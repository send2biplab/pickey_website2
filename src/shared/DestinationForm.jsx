import React from 'react'

export default function DestinationForm() {

    return (
        <>

            <section>
                <form>
                    <div className="border_right">
                        <label htmlFor="where"> Where </label>
                        <input id="where" type="text" placeholder="City,Airport,Address or hotel" />
                    </div>
                    
                    <div className="border_right">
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
                        <img src="./yellow_search.png" alt=" search cars " />
                    </div>
                </form>
            </section>
            
        </>
    )
}
