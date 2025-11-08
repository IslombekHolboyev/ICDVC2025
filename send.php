<?php
// Конфигурация Telegram
$botToken = '8525245079:AAE3eTKWwx_7taCVFq39qB22JoNgrc_9Bmg';
$chatId = 2005011383; // твой Telegram ID

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $name = strip_tags(trim($_POST['name']));
    $contact = strip_tags(trim($_POST['contact']));

    // Проверка файла
    if(isset($_FILES['file']) && $_FILES['file']['error'] === UPLOAD_ERR_OK) {
        $fileTmpPath = $_FILES['file']['tmp_name'];
        $fileName = $_FILES['file']['name'];
        $fileExtension = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

        $allowedExts = ['pdf', 'doc', 'docx', 'jpg', 'png'];
        if(!in_array($fileExtension, $allowedExts)) {
            die("Ошибка: допустимы только pdf, doc, docx, jpg, png");
        }

        if(!file_exists($fileTmpPath)) {
            die("Файл не найден для отправки!");
        }

        // Отправка файла в Telegram
        $url = "https://api.telegram.org/bot$botToken/sendDocument";

        $postFields = [
            'chat_id' => $chatId,
            'document' => new CURLFile(realpath($fileTmpPath)),
            'caption' => "Имя: $name\nКонтакт: $contact"
        ];

        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $postFields);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        $response = curl_exec($ch);
        curl_close($ch);

        // Проверка ответа от Telegram
        $res = json_decode($response, true);
        if($res && isset($res['ok']) && $res['ok'] === true) {
            echo "Заявка успешно отправлена в Telegram!";
        } else {
            echo "Ошибка отправки в Telegram. Ответ сервера: ";
            var_dump($response);
        }

    } else {
        echo "Файл не выбран или произошла ошибка загрузки.";
    }

} else {
    echo "Неверный метод запроса.";
}
?>

<?php
if(isset($_COOKIE['resume_sent'])){
    die("Вы уже отправили резюме. Повторная отправка невозможна.");
}

if($_SERVER['REQUEST_METHOD'] === 'POST') {
    // здесь код обработки формы
    // ...
    
    // После успешной отправки ставим cookie на 1 год
    setcookie('resume_sent', '1', time() + 365*24*60*60, "/");
    echo "Резюме успешно отправлено!";
}
?>