<?php
/**
 * Offerteformulier Fix Cleaning: ontvangt de aanvraag (met max. 10 foto's) en mailt die door.
 * Alleen dit blok hoeft eventueel aangepast te worden.
 */
$ONTVANGER   = 'VUL-HIER-JE-EMAILADRES-IN@fixcleaning.nl'; // waar de aanvragen naartoe gaan
$AFZENDER    = 'noreply@fixcleaning.nl';                  // moet een adres op je eigen domein zijn
$BEDRIJF     = 'Fix Cleaning';
$MAX_FOTOS   = 10;
$MAX_FOTO    = 15 * 1024 * 1024;   // per foto
$MAX_TOTAAL  = 150 * 1024 * 1024;  // alle foto's samen
$MAX_BIJLAGE = 20 * 1024 * 1024;   // zoveel foto's gaan als bijlage mee; de rest blijft op de server
$MAX_PER_UUR = 5;                  // aanvragen per bezoeker (IP-adres) per uur
// ---------------------------------------------------------------------------------------------

header('X-Content-Type-Options: nosniff');
$wilJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;
$engels  = strpos($_SERVER['HTTP_REFERER'] ?? '', '/en/') !== false;

function antwoord(int $code, string $melding = '') {
    global $wilJson, $engels;
    http_response_code($code);
    if ($wilJson) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $code < 300, 'melding' => $melding]);
    } elseif ($code < 300) {
        header('Location: ' . ($engels ? '/en/offerte/bedankt/' : '/offerte/bedankt/'), true, 303);
    } else {
        header('Content-Type: text/plain; charset=utf-8');
        echo $melding ?: 'Het versturen is niet gelukt.';
    }
    exit;
}
function schoon(string $s, int $max = 2000): string {
    $s = trim(str_replace(["\r\n", "\r"], "\n", $s));
    $s = preg_replace('/[^\P{C}\n\t]/u', '', $s) ?? '';
    return mb_substr($s, 0, $max);
}
function kopregel(string $s): string { return trim(preg_replace('/[\r\n]+/', ' ', $s)); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') antwoord(405, 'Alleen POST.');

// Te grote aanvraag (PHP heeft $_POST dan al leeggemaakt)
$lengte = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($lengte > $MAX_TOTAAL + 5 * 1024 * 1024) antwoord(413, 'De foto\'s zijn samen te groot.');
if ($lengte > 0 && empty($_POST) && empty($_FILES)) antwoord(413, 'De foto\'s zijn samen te groot.');

// Spamrobot: verborgen veld ingevuld -> doen alsof het gelukt is
if (!empty($_POST['website'])) antwoord(200);

// Niet te vaak per bezoeker
$ip = $_SERVER['REMOTE_ADDR'] ?? 'onbekend';
$telbestand = sys_get_temp_dir() . '/fixcleaning-aanvragen.json';
$fh = @fopen($telbestand, 'c+');
if ($fh && flock($fh, LOCK_EX)) {
    $data = json_decode(stream_get_contents($fh) ?: '{}', true) ?: [];
    $nu = time();
    foreach ($data as $k => $tijden) { $data[$k] = array_values(array_filter($tijden, fn($t) => $t > $nu - 3600)); if (!$data[$k]) unset($data[$k]); }
    $sleutel = hash('sha256', $ip);
    if (count($data[$sleutel] ?? []) >= $MAX_PER_UUR) { flock($fh, LOCK_UN); fclose($fh); antwoord(429, 'Te veel aanvragen. Probeer het later opnieuw.'); }
    $data[$sleutel][] = $nu;
    ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($data)); fflush($fh); flock($fh, LOCK_UN); fclose($fh);
}

// Verplichte velden
$naam   = kopregel(schoon($_POST['Naam'] ?? '', 120));
$email  = kopregel(schoon($_POST['E-mail'] ?? '', 200));
$adres  = kopregel(schoon($_POST['Locatie'] ?? '', 300));
if ($naam === '' || $adres === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) antwoord(422, 'Vul naam, e-mailadres en adres in.');

// Alle antwoorden in de volgorde van het formulier
$regels = [];
foreach ($_POST as $veld => $waarde) {
    if ($veld === 'website') continue;
    $label = str_replace('_', ' ', (string)$veld);
    $tekst = is_array($waarde) ? implode(', ', array_map(fn($v) => schoon((string)$v, 300), $waarde)) : schoon((string)$waarde);
    if ($tekst === '') continue;
    $regels[] = $label . ': ' . $tekst;
}

// Foto's controleren
$fotos = [];
if (!empty($_FILES['Foto']['name']) && is_array($_FILES['Foto']['name'])) {
    $totaal = 0;
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    foreach ($_FILES['Foto']['name'] as $i => $origNaam) {
        $fout = $_FILES['Foto']['error'][$i];
        if ($fout === UPLOAD_ERR_NO_FILE) continue;
        if ($fout === UPLOAD_ERR_INI_SIZE || $fout === UPLOAD_ERR_FORM_SIZE) antwoord(413, 'Een foto is groter dan 15 MB.');
        if ($fout !== UPLOAD_ERR_OK) antwoord(400, 'Een foto kon niet worden ontvangen.');
        $tmp = $_FILES['Foto']['tmp_name'][$i];
        if (!is_uploaded_file($tmp)) continue;
        $grootte = filesize($tmp);
        if ($grootte > $MAX_FOTO) antwoord(413, 'Een foto is groter dan 15 MB.');
        $totaal += $grootte;
        if ($totaal > $MAX_TOTAAL) antwoord(413, 'De foto\'s zijn samen groter dan 150 MB.');
        if (count($fotos) >= $MAX_FOTOS) antwoord(413, 'Maximaal 10 foto\'s.');
        $mime = $finfo->file($tmp) ?: 'application/octet-stream';
        $ext  = strtolower(pathinfo((string)$origNaam, PATHINFO_EXTENSION));
        $toegestaan = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/heic' => 'heic', 'image/heif' => 'heif'];
        if (isset($toegestaan[$mime])) $ext = $toegestaan[$mime];
        elseif (!in_array($ext, ['heic', 'heif'], true)) antwoord(415, 'Alleen foto\'s (JPG, PNG of HEIC) zijn toegestaan.');
        $fotos[] = ['tmp' => $tmp, 'naam' => 'foto-' . (count($fotos) + 1) . '.' . $ext, 'mime' => isset($toegestaan[$mime]) ? $mime : 'image/' . $ext, 'grootte' => $grootte];
    }
}

// Foto's bewaren buiten de openbare map (te vinden in Plesk via Bestandsbeheer -> aanvragen-fotos)
$map = '';
if ($fotos) {
    $basis = dirname(__DIR__) . '/aanvragen-fotos';
    $map = $basis . '/' . date('Y-m-d-His') . '-' . preg_replace('/[^a-z0-9]+/', '-', strtolower($naam)) . '-' . bin2hex(random_bytes(3));
    if (!is_dir($map) && !@mkdir($map, 0750, true)) $map = '';
    foreach ($fotos as &$f) { if ($map && move_uploaded_file($f['tmp'], "$map/{$f['naam']}")) $f['pad'] = "$map/{$f['naam']}"; else $f['pad'] = $f['tmp']; }
    unset($f);
}

// Mail opbouwen
$type = kopregel(schoon($_POST['Type_opdrachtgever'] ?? $_POST['Type opdrachtgever'] ?? '', 80));
$onderwerp = 'Offerteaanvraag: ' . $naam . ($type ? " ($type)" : '');
$tekst  = "Nieuwe offerteaanvraag via fixcleaning.nl" . ($engels ? ' (Engelse site)' : '') . "\n";
$tekst .= str_repeat('-', 50) . "\n" . implode("\n", $regels) . "\n" . str_repeat('-', 50) . "\n";
$bijlagen = []; $opServer = [];
$ruimte = $MAX_BIJLAGE;
foreach ($fotos as $f) { if ($f['grootte'] <= $ruimte) { $bijlagen[] = $f; $ruimte -= $f['grootte']; } else { $opServer[] = $f['naam']; } }
if ($fotos) {
    $tekst .= count($fotos) . " foto('s) meegestuurd" . ($bijlagen ? ', ' . count($bijlagen) . ' als bijlage' : '') . ".\n";
    if ($opServer) $tekst .= "Te groot voor de mail, staan op de server: " . implode(', ', $opServer) . "\n";
    if ($map) $tekst .= "Alle foto's staan in Plesk in: " . basename(dirname($map)) . '/' . basename($map) . "\n";
}
$tekst .= "\nBeantwoorden van deze mail gaat direct naar " . $email . ".\n";

$grens = 'fc-' . bin2hex(random_bytes(12));
$koppen  = "From: $BEDRIJF <$AFZENDER>\r\n";
$koppen .= 'Reply-To: ' . mb_encode_mimeheader($naam, 'UTF-8') . " <$email>\r\n";
$koppen .= "MIME-Version: 1.0\r\n";
$koppen .= "Content-Type: multipart/mixed; boundary=\"$grens\"\r\n";
$body  = "--$grens\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($tekst)) . "\r\n";
foreach ($bijlagen as $f) {
    $inhoud = @file_get_contents($f['pad']);
    if ($inhoud === false) continue;
    $body .= "--$grens\r\nContent-Type: {$f['mime']}; name=\"{$f['naam']}\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$f['naam']}\"\r\n\r\n" . chunk_split(base64_encode($inhoud)) . "\r\n";
}
$body .= "--$grens--\r\n";

$gelukt = mail($ONTVANGER, mb_encode_mimeheader($onderwerp, 'UTF-8'), $body, $koppen, '-f' . $AFZENDER);
if (!$gelukt) antwoord(500, 'Het versturen is niet gelukt. Probeer het later opnieuw of bel ons.');

// Bevestiging naar de klant
$bevestiging = $engels
    ? "Dear $naam,\n\nThank you for your quote request. We have received it and will contact you as soon as possible to discuss the details.\n\nKind regards,\n$BEDRIJF\n+31 6 83523694\nhttps://fixcleaning.nl"
    : "Beste $naam,\n\nBedankt voor uw offerteaanvraag. We hebben hem goed ontvangen en nemen zo snel mogelijk contact met u op om de situatie te bespreken.\n\nMet vriendelijke groet,\n$BEDRIJF\n06 83523694\nhttps://fixcleaning.nl";
$bKoppen = "From: $BEDRIJF <$AFZENDER>\r\nReply-To: $ONTVANGER\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n";
@mail($email, mb_encode_mimeheader($engels ? 'We have received your quote request' : 'We hebben uw offerteaanvraag ontvangen', 'UTF-8'), chunk_split(base64_encode($bevestiging)), $bKoppen, '-f' . $AFZENDER);

antwoord(200);
