import React, { useContext } from 'react'
import ChangeThemeButton from './ChangeThemeButton'
import { Main } from './Main'
import Footer from './Footer'
import ThemeContext from '../context/ThemeContext'

const Container = () => {
    const {theme}=useContext(ThemeContext);
  return (
<>
<div className={theme}>
<ChangeThemeButton/>
<Main/>
<Footer/>
</div>

</>
)
}

export default Container