<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Photo Frame</title>

        <script src="js/jquery-3.7.1.min.js"></script>

        <link rel="stylesheet" href="css/style.css">
    </head>
    <body>
        <button id="settingsBtn">⚙️</button>

        <div id="settingsMenu">
            <h2>Settings</h2>

            <label class="location-wrapper">
                Location
                <input type="text" id="location" autocomplete="off">
                <div id="locationResults"></div>
            </label>

            <button id="saveSettings">Save</button>
        </div>

        <div id="weather">
            <div id="temperature">--°</div>
            <div id="icon">❔</div>
            <div id="humidity">--%</div>
        </div>

        <div id="slideshow">
            <?php
            $directory = 'images';

            $images = [];

            foreach (glob(__DIR__ . "/$directory/*.{jpg,jpeg,png,gif,webp,avif,bmp}", GLOB_BRACE) as $file) {
                $images[] = "$directory/" . basename($file);
            }

            shuffle($images);

            foreach ($images as $index => $image) {
                if ($index === 0) {
                    // First image
                    echo '<img src="'.$image.'" class="slide active">';
                } else {
                    // All other images
                    echo '<img src="'.$image.'" class="slide">';
                }
            }
            ?>
        </div>

        <script src="js/settings.js"></script>
        <script src="js/slideshow.js"></script>
        <script src="js/weather.js"></script>


    </body>
</html>