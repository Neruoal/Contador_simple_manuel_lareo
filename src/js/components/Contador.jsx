import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock, faUser } from '@fortawesome/free-solid-svg-icons'


function Contador({num4, num3, num2, num1}){
	return ( 

		<div className="Count">
			<div className="icon"><FontAwesomeIcon icon={faClock} /></div>
			<div className="four">{num4 % 10}</div>
			<div className="three">{num3 % 10}</div>
			<div className="two">{num2 % 10}</div>
			<div className="one">{num1 % 10}</div>
		</div>

	)
}

export default Contador;