; 猛贰录屏 Windows installer (Inno Setup)
#define MyAppName "猛贰录屏"
#define MyAppVersion "0.8.0"
#define MyAppExe "MengErRecorder.exe"
[Setup]
AppId=3395a99b-7299-496e-8697-0d11040556d8
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppVerName={#MyAppName} 0.8
AppPublisher=猛贰录屏
AppPublisherURL=https://nebu.nat100.top/menger-site/
AppSupportURL=https://gitee.com/wuzhiguo/menger-screen-recording
AppCopyright=© 2026 猛贰录屏
VersionInfoVersion=0.8.0.0
VersionInfoDescription=猛贰录屏 Windows 安装程序
VersionInfoProductName=猛贰录屏
DefaultDirName={localappdata}\Programs\MengErRecorder
DefaultGroupName=猛贰录屏
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
OutputDir=output
OutputBaseFilename=MengErRecorder-Setup-0.8.0
SetupIconFile=..\public\brand\menger.ico
UninstallDisplayIcon={app}\assets\brand\menger.ico
UninstallDisplayName=猛贰录屏
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
CloseApplications=yes
RestartApplications=no
AllowNoIcons=yes
VersionInfoTextVersion=0.8.0
[Languages]
Name: "chinesesimplified"; MessagesFile: "ChineseSimplified.isl"
[Tasks]
Name: "desktopicon"; Description: "创建桌面快捷方式"; GroupDescription: "附加快捷方式："; Flags: unchecked
[Files]
Source: "payload\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs
[Icons]
Name: "{group}\猛贰录屏"; Filename: "{app}\{#MyAppExe}"; WorkingDir: "{app}"; IconFilename: "{app}\assets\brand\menger.ico"
Name: "{group}\卸载 猛贰录屏"; Filename: "{uninstallexe}"; WorkingDir: "{app}"
Name: "{autodesktop}\猛贰录屏"; Filename: "{app}\{#MyAppExe}"; WorkingDir: "{app}"; IconFilename: "{app}\assets\brand\menger.ico"; Tasks: desktopicon
[Run]
Filename: "{app}\{#MyAppExe}"; Description: "启动猛贰录屏"; WorkingDir: "{app}"; Flags: nowait postinstall skipifsilent
[UninstallDelete]
Type: filesandordirs; Name: "{app}\logs"
Type: filesandordirs; Name: "{app}\recordings"
Type: filesandordirs; Name: "{app}\config"