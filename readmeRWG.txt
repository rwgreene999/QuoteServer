start from
https://www.youtube.com/watch?v=ENrzD9HAZK4
now moving on to my stuff

- npm init -y
- npm install express
- npm install typescript --save-dev
- npx tsc --init
  this will compile ts code
- created start of "start": "ts-node index.ts"
  never installed ts-node so not used
- wanted to automate some of this, so referenced newMistyMountains
- npm install nodemon --save-dev
- npm install npm-run-all --save-dev
  so far, not using npm-run-all
- got this going, seems good with npm run watchall ,watch everything excep dist folder, windows xcopy, and tsc
  "copy-data": "xcopy data dist\\data /Y /s",
  "build": "tsc",
  "watchall": "nodemon --watch **/\* --ignore dist/** --exec \"npm run copy-data && npm run build && node dist/startingPoint.js\" "
  s
