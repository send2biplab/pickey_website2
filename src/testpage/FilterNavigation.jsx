import React from 'react';

import { Navbar, Nav, } from 'react-bootstrap';

import TwoColumn from "./TwoColumn";

import filter_navigation_classes from "./FlterNavigation.module.scss"

export default function FilterNavigation() {

    return (

        <>

            <Navbar bg="#fff" expand="lg" className={filter_navigation_classes.filter_navigation}>
                <Navbar.Brand href="/car"> <img className={filter_navigation_classes.pickey} src="./color_logo.png" alt="pickey" /> </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                    <form className={filter_navigation_classes.flter_navigation_form}>
                        <div>
                            <label htmlFor="where"> Where </label>
                            <input id="where" type="text" placeholder="City,Airport,Address or hotel" />
                        </div>
                        
                        <div>
                            <label htmlFor="from"> From </label>
                            <TwoColumn>
                                <input id="from" type="date" value="2013-01-08" />
                                <input type="time" name="from_time" id="from_time" value = "10:00" />
                            </TwoColumn>
                        </div>
                        <div>
                            <label htmlFor="where"> Until </label>
                            <TwoColumn>
                                <input id="from" type="date" value="2013-01-08" />
                                <input type="time" name="until_time" id="until_time" value = "10:00" />
                            </TwoColumn>
                        </div>
                        <div>
                            <img src="./user_1_png.png" alt=" search cars " />
                        </div>
                    </form>
                </Nav>
                </Navbar.Collapse>
            </Navbar>
                    
        </>

    )
}
