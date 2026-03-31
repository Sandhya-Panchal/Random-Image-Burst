let arr=[
    './photo1.png',
    './photo2.png',
    './photo3.png',
    './photo4.png',
]
let btn=document.querySelector('button')
let body=document.querySelector('body')

btn.addEventListener('click',function(){
  let number=4;
    for(let i=0;i<number;i++){
        
        let x= Math.random()*80;
        let y= Math.random()*80;
        let rot=Math.random()*360;
          
        let img=document.createElement('img')
        img.setAttribute('src',arr[Math.floor(Math.random()*arr.length)]);
        img.style.height='100px'
        img.style.position='absolute';
        img.style.left=x+'%';
        img.style.top=y+'%'
        img.style.rotate=rot+'deg';
        body.appendChild(img)
    }
    })
