@echo off
where cl >nul 2>&1
if errorlevel 1 (
  echo Open this script from the Visual Studio Developer Command Prompt.
  exit /b 1
)
cl /nologo /EHsc /W3 /Fe:enigma.exe enigma.cpp
if errorlevel 1 exit /b 1
enigma.exe
