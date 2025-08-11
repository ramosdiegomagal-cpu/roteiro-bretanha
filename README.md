# Roteiro Bretanha 2025

Webapp React interativo com mapas e filtros para seu roteiro.

## Como rodar localmente
1. Instale Node.js (versão LTS) e npm.
2. Instale dependências: `npm install`
3. Crie um arquivo `.env` com:
   ```env
   REACT_APP_GOOGLE_MAPS_KEY=SUA_API_KEY
   ```
4. Rode: `npm start`

## Como publicar no Vercel
1. Crie conta em https://vercel.com/
2. Suba este código para um repositório no GitHub.
3. No Vercel, conecte seu repositório.
4. Adicione variável `REACT_APP_GOOGLE_MAPS_KEY` com sua chave.
5. Deploy!
