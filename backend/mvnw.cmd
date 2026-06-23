@echo off
:: Maven Wrapper for Windows
:: Auto-downloads Maven 3.9.6 on first run

set MAVEN_VERSION=3.9.6
set DIST_URL=https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/%MAVEN_VERSION%/apache-maven-%MAVEN_VERSION%-bin.zip
set MAVEN_HOME=%USERPROFILE%\.m2\wrapper\dists\apache-maven-%MAVEN_VERSION%
set MVN_EXE=%MAVEN_HOME%\apache-maven-%MAVEN_VERSION%\bin\mvn.cmd

if exist "%MVN_EXE%" goto :run

echo Downloading Maven %MAVEN_VERSION%...
if not exist "%MAVEN_HOME%" mkdir "%MAVEN_HOME%"

powershell -Command "Invoke-WebRequest -Uri '%DIST_URL%' -OutFile '%MAVEN_HOME%\maven.zip'"
powershell -Command "Expand-Archive -Path '%MAVEN_HOME%\maven.zip' -DestinationPath '%MAVEN_HOME%' -Force"
del "%MAVEN_HOME%\maven.zip"
echo Maven downloaded successfully!

:run
"%MVN_EXE%" %*
