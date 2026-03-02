import React from 'react';
import logo from '../../assets/images/logo.png'
import dollar_icon from '../../assets/images/dollar.png'

const Header = ({availableBalance}) => {
    return (
        <div className='bg-base-100 shadow-sm'>
            <div className="navbar max-w-[1200px] m-auto">
                <div className="flex-1">
                    <a className="">
                        <img className='w-[60px] h-[60px]' src={logo} alt="" />
                    </a>
                </div>
                <div className="flex-none">
                    <button className="btn">
                        <strong>{availableBalance}</strong>
                        <strong>Coin</strong>
                        <img src={dollar_icon} alt="" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Header;