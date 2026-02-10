$content = Get-Content -Path "d:\Новая папка (9)\ClassRPG_v3_Deploy\public\index.html" -Raw

# Fix H4
$content = $content -replace '< h4 >', '<h4>'
$content = $content -replace '</h4 >', '</h4>'
$content = $content -replace '<h4 >', '<h4>'

# Fix DIV
$content = $content -replace '< div', '<div'
$content = $content -replace '</div >', '</div>'
$content = $content -replace '<div >', '<div>'

# Fix H1, H2, H3
$content = $content -replace '< h1 >', '<h1>'
$content = $content -replace '<h1 >', '<h1>'
$content = $content -replace '< h2 >', '<h2>'
$content = $content -replace '<h2 >', '<h2>'
$content = $content -replace '< h3 >', '<h3>'
$content = $content -replace '<h3 >', '<h3>'

# Fix BUTTON
$content = $content -replace '< button', '<button'
$content = $content -replace '</button >', '</button>'
$content = $content -replace '<button >', '<button>'

# Fix P
$content = $content -replace '< p >', '<p>'
$content = $content -replace '<p >', '<p>'

# Fix INPUT
$content = $content -replace '< input', '<input'

# Fix SPAN
$content = $content -replace '< span', '<span'
$content = $content -replace '</span >', '</span>'

# Fix general closing tags with space
$content = $content -replace ' >', '>'

# Refine standard tags that might have been broken by ' >' -> '>' if they had attributes
# Actually ' >' -> '>' is risky for things like `class="foo" >`.
# Let's be more specific.
$content = $content -replace 'class="([^"]+)" >', 'class="$1">'
$content = $content -replace 'style="([^"]+)" >', 'style="$1">'
$content = $content -replace 'onclick="([^"]+)" >', 'onclick="$1">'

# Fix specific broken lines seen in view_file
$content = $content -replace '< div class="header" >', '<div class="header">'
$content = $content -replace '< div class="login-screen" >', '<div class="login-screen">'
$content = $content -replace '< div class="students-grid" >', '<div class="students-grid">'
$content = $content -replace '< div class="settings-panel" >', '<div class="settings-panel">'
$content = $content -replace '< div class="modal-overlay"', '<div class="modal-overlay"'

Set-Content -Path "d:\Новая папка (9)\ClassRPG_v3_Deploy\public\index.html" -Value $content
Write-Host "Fixed HTML tags in index.html"
