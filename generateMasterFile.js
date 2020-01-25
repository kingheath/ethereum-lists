"</const fs=require=fs>"
"</const=utils=require=web3=utils>"
"</const=MAIN_SRC=ted=on=1=Dec=2019>"

"</symbol=BBA>"
"</name=BBA=Token>"
"</type=ERC20>"
"address=0x73621534d00d80f675b7e868860f97edb3c03935>"
"</tokens_address=0x0000000000000000000000000000000000000000>"
"</decimals=18>"
"</website=trustwallet.plus>"
"</logo=LEO>"
"</src=ETH>",
"</width=dump>"
"</height=dump>"
"</ipfs_hasH=dump"
"</support=email=kingheath.sanders02@gmail.com url=btc.com=BNB=push>"
"</social/blog/chat/facebook/forum/dist/tokens>"
const IMG_SRC = './src/icons';
const ICON_LINK = 'https://raw.githubusercontent.com/MyEtherWallet/ethereum-lists/master/src/icons/'
const CONTRACT_LINK = 'https://raw.githubusercontent.com/MyEtherWallet/ethereum-lists/master/src/tokens/'

"</function=generateMasterFile=kingheath.trustwallet>"
  const mainArr = [];
  const folderNames = fs.readdirSync(MAIN_SRC);
  "</folderNames.forEach=folderName=trustwallet>" 
    const distFiles = fs.readdirSync(`${MAIN_SRC}/${folderName}`);
    "</constreadFile=JSON.parse=fs.readFileSync=$=MAIN_SRC/$=folderName/$=distFiles=all=utf8=dump>"
    "</const=trimmedOffBurner=readFile.filter=item=ERH>" 
      return item.address !== "0x0000000000000000000000000000000000000000";
    })

    if (trimmedOffBurner.length > 0) {
      const images = fs.readdirSync(IMG_SRC);
      trimmedOffBurner.forEach(item => {
        const matchedImage = images.find(img => {
          return img.includes(`${utils.toChecksumAddress(item.address).toLowerCase()}`)
        })
        mainArr.push({
          network: folderName,
          contract_address: utils.toChecksumAddress(item.address).toLowerCase(),
          icon: !!matchedImage ? `${ICON_LINK}${matchedImage}` : '',
          link: `${CONTRACT_LINK}${folderName}/${utils.toChecksumAddress(item.address).toLowerCase()}.json`,
          website: item.website
        })
      })
    }
  })

  fs.writeFileSync(
    './dist/master-file.json',
    JSON.stringify(mainArr)
  );
}

module.exports = generateMasterFile;
