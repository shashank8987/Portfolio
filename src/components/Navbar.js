import React from 'react'

export const Navbar = () => {
  return (
    <div>
      <div style={{display:'flex',height:'100vh',width:'100vw'}}>
        <div style={{display:'flex',backgroundColor:'#16497dff',flex:1,alignItems:'center',justifyContent:'center'}}>
          <div style={{backgroundColor:'#e3e3e364',height:'34%',width:'78%',borderRadius:'50px',boxShadow:'0 0px 20px rgba(255,255,255,0.8)'}}>
            <div style={{marginLeft:'4%',marginTop:'4%',fontSize:'270%',fontFamily:'ui-rounded',color:'#292929ff'}}>Welcome to my portfolio!</div>
            <div style={{marginLeft:'4%',marginTop:'4%',fontSize:'130%',fontFamily:'ui-rounded',color:'#343434ee'}}>I’m really glad you’re here. I hope you’re having an amazing day. This space is a small window into my work, ideas, and the things I love building. Feel free to explore the projects, check out my skills, and get a sense of what I enjoy creating. Thanks for stopping by — hope you find something inspiring . . . 😊</div>
          </div>
        </div>
        <div style={{backgroundColor:'#16497dff',flex:1}}>
          
        </div>
      </div>
    </div>
  )
}
