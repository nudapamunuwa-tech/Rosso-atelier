export const cars = [
 ['296-gtb','296 GTB','Hybrid berlinetta','3.0 L twin-turbo V6 hybrid',830,'2.9','330+','https://www.ferrari.com/en-EN/auto/296-gtb'],
 ['296-gts','296 GTS','Open-air performance','3.0 L twin-turbo V6 hybrid',830,'2.9','330+','https://www.ferrari.com/en-EN/auto/296-gts'],
 ['sf90-stradale','SF90 Stradale','Hybrid supercar','4.0 L twin-turbo V8 hybrid',1000,'2.5','340','https://www.ferrari.com/en-EN/auto/sf90-stradale'],
 ['12cilindri','12Cilindri','Naturally aspirated grand tourer','6.5 L V12',830,'2.9','340+','https://www.ferrari.com/en-EN/auto/ferrari-12cilindri'],
 ['purosangue','Purosangue','Four-door grand tourer','6.5 L V12',725,'3.3','310+','https://www.ferrari.com/en-EN/auto/ferrari-purosangue'],
 ['roma-spider','Roma Spider','Open-top grand tourer','3.9 L twin-turbo V8',620,'3.4','320+','https://www.ferrari.com/en-EN/auto/ferrari-roma-spider'],
 ['f80','F80','Limited-series supercar','3.0 L twin-turbo V6 hybrid',1200,'2.15','350','https://www.ferrari.com/en-EN/auto/f80']
].map(([slug,name,kind,engine,power,acceleration,speed,source])=>({slug:String(slug),name:String(name),kind:String(kind),engine:String(engine),power:Number(power),acceleration:String(acceleration),speed:String(speed),source:String(source)}));
export const types=['Vehicle information','Quotation','Test drive','Private viewing','Financing','Trade-in','Pre-owned sourcing','Newsletter'];
export const colours=[['Rosso-inspired','#dc0000'],['Nero-inspired','#25262a'],['Argento-inspired','#bfc1c4'],['Giallo-inspired','#f7c500']];
