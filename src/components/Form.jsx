import '../css/components/Form.css';
import IconEyes from '../assets/images/icon-eye.svg';

const Form = () => {
    return (  
        <div className="container__form">
            <form action="#" className="form">
                <header className="title__form">
                    <p>
                        New operador
                    </p>
                    <span>
                        All fields required
                    </span>
                </header>
                <div className="container__info__inputs">
                    <div className="input">
                        <div className="container__label">
                            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="hsl(77 90% 59%)" viewBox="0 0 24 24" ><path d="M10.21 6.29 8.8 7.7l4.29 4.29-4.29 4.29 1.41 1.41 5-5a.996.996 0 0 0 0-1.41l-5-5Z"></path></svg>
                            <label htmlFor='callsign'>Callsign</label>
                        </div>
                        <input type='text' name='name' id='callsign' autoComplete='nickname' placeholder='e.g. Vortex_07'/>
                        <span className='requirement'></span>
                    </div>
                    <div className="input">
                        <div className="container__label">
                            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="hsl(77 90% 59%)" viewBox="0 0 24 24" ><path d="M10.21 6.29 8.8 7.7l4.29 4.29-4.29 4.29 1.41 1.41 5-5a.996.996 0 0 0 0-1.41l-5-5Z"></path></svg>
                            <label htmlFor='email'>Email</label>
                        </div>
                        <input type='email' name='email' id='email' autoComplete='email' placeholder='you@exameple.com'/>
                    </div>
                    <div className="input">
                        <div className="container__label">
                            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="hsl(77 90% 59%)" viewBox="0 0 24 24" ><path d="M10.21 6.29 8.8 7.7l4.29 4.29-4.29 4.29 1.41 1.41 5-5a.996.996 0 0 0 0-1.41l-5-5Z"></path></svg>
                            <label htmlFor='password'>Password</label>
                        </div>
                        <div className="container__password">
                            <input type='password' name='password' id='password' autoComplete='new-password'/>
                            <img src={IconEyes} alt="IconEyes" />
                        </div>
                        <span>At least 8 characters</span>
                    </div>
                    <div className="input">
                        <div className="container__label">
                            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="hsl(77 90% 59%)" viewBox="0 0 24 24" ><path d="M10.21 6.29 8.8 7.7l4.29 4.29-4.29 4.29 1.41 1.41 5-5a.996.996 0 0 0 0-1.41l-5-5Z"></path></svg>
                            <label htmlFor='confirmPassword'>Confirm Password</label>
                        </div>
                        <div className="container__password">
                            <input type='password' name='password' id='confirmPassword' autoComplete='new-password'/>
                            <img src={IconEyes} alt="IconEyes" />
                        </div>
                    </div>
                </div>
                <div className="container__terms">
                    <input type='checkbox' name='terms'id='terms'/>
                    <p>
                        I accept the <span>Terms</span> and <span>Privacy Policy</span>
                    </p>
                </div>
                <button type='submit'>Initialize Account</button>
                <p>
                    Already an operator? <a href="#">Log in</a>
                </p>
            </form>
        </div>
    );
}
 
export default Form;