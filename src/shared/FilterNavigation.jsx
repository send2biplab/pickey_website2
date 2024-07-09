import React from 'react';

import { Navbar, Nav, } from 'react-bootstrap';

import TwoColumn from "./TwoColumn";

import filter_navigation_classes from "./FlterNavigation.module.scss"
import { ConfigFile } from '../service/ConfigFile';

export default function FilterNavigation() {

    return (

        <>

            <Navbar bg="#fff" expand="lg" className={filter_navigation_classes.filter_navigation}>
                <Navbar.Brand href="/car"> <img className={filter_navigation_classes.pickey} src={ConfigFile.LocalUrl+'color_logo.png'} alt="pickey" /> </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                    <form className={filter_navigation_classes.flter_navigation_form}>
                        <div className='p-2 px-4'>
                            <label htmlFor="where"> Where </label>
                            <input id="where" type="text" placeholder="City,Airport,Address or hotel" />
                        </div>
                        
                        <div className='p-2 px-4'>
                            <label htmlFor="from"> From </label>
                            <TwoColumn>
                                <input id="from" type="date" value="2013-01-08" />
                                <input type="time" name="from_time" id="from_time" value = "10:00" />
                            </TwoColumn>
                        </div>
                        <div className='p-2 px-4'>
                            <label htmlFor="where"> Until </label>
                            <TwoColumn>
                                <input id="from" type="date" value="2013-01-08" />
                                <input type="time" name="until_time" id="until_time" value = "10:00" />
                            </TwoColumn>
                        </div>
                        <div className='p-2 px-2 flex-end'>
                            <img src={ConfigFile.LocalUrl+'user_1_png.png'}  alt=" search cars " />
                        </div>
                    </form>
                </Nav>
                </Navbar.Collapse>
            </Navbar>
                    
        </>

    )
}
