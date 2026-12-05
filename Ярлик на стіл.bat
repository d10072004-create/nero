@echo off
cd /d "%~dp0"
powershell -NoProfile -Command "$s=(New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Desktop')+'\Nero.lnk'); $s.TargetPath='%~dp0Nero.vbs'; $s.WorkingDirectory='%~dp0'; $s.WindowStyle=7; $s.Description='Nero'; $s.Save()"
echo Ярлик Nero лежить на робочому столі. Далі вистачить подвійного кліку.
pause
