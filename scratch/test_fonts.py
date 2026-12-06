html_content = '''<!DOCTYPE html>
<html>
<head>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Almendra:wght@400;700&family=Berkshire+Swash&family=Eagle+Lake&family=Fondamento&family=Germania+One&family=Great+Vibes&family=Henny+Penny&family=Macondo&family=MedievalSharp&family=Metamorphous&family=Milonga&family=New+Rocker&family=Pirata+One&family=Playball&family=Spirax&family=UnifrakturMaguntia&family=Cinzel+Decorative:wght@700&display=swap" rel="stylesheet">
<style>
body { background: #000; color: #fff; font-size: 26px; padding: 20px; }
.ref { margin-bottom: 20px; }
.row { margin: 12px 0; border-bottom: 1px solid #222; padding-bottom: 6px; }
.label { font-size: 14px; color: #888; font-family: sans-serif; display: inline-block; width: 180px; }
</style>
</head>
<body>
<div class="ref"><img src="../assets/ref_query.png" style="vertical-align:middle;"> <span class="label" style="color:gold">ORIGINAL QUERY</span></div>
<div class="ref"><img src="../assets/ref_trendora.png" style="vertical-align:middle;"> <span class="label" style="color:gold">ORIGINAL LOGO</span></div>

<div class="row"><span class="label">MedievalSharp</span><span style="font-family: 'MedievalSharp'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">Pirata One</span><span style="font-family: 'Pirata One'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">Almendra</span><span style="font-family: 'Almendra'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">Berkshire Swash</span><span style="font-family: 'Berkshire Swash'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">Metamorphous</span><span style="font-family: 'Metamorphous'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">Fondamento</span><span style="font-family: 'Fondamento'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">Eagle Lake</span><span style="font-family: 'Eagle Lake'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">Macondo</span><span style="font-family: 'Macondo'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">Milonga</span><span style="font-family: 'Milonga'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">New Rocker</span><span style="font-family: 'New Rocker'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">Germania One</span><span style="font-family: 'Germania One'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">Spirax</span><span style="font-family: 'Spirax'">What are you looking for ? | Trendora</span></div>
<div class="row"><span class="label">Great Vibes (Logo)</span><span style="font-family: 'Great Vibes'">Trendora</span></div>
<div class="row"><span class="label">Playball (Logo)</span><span style="font-family: 'Playball'">Trendora</span></div>
</body>
</html>
'''
with open('scratch/font_test.html', 'w', encoding='utf-8') as f:
    f.write(html_content)
print('Wrote scratch/font_test.html successfully')

