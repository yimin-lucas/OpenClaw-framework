@echo off
setlocal
set "GIT_HOME=%~dp0tools\git\cmd"
if not exist "%GIT_HOME%\git.exe" (
  echo Local Git not found at "%GIT_HOME%".
  exit /b 1
)
set "PATH=%GIT_HOME%;%PATH%"
"%GIT_HOME%\git.exe" %*
