import './ToggleButton.css';

function ToggleButton({ state, handleToggle,switchId, width}) {
    const colorOne="var(--color-contrast)";
    const colorTwo="#d9d9d9";
    return (
    <div className="toggle-switch">
        <label
            className="switch-label"
            htmlFor={'toggle-switch-'+switchId}
            style={{ 
                background: state ? colorOne : colorTwo,
                width :  width+'px',
                height : width/2+'px',
                borderRadius : width+'px',
            }}
            
        >
            <input
                checked={state}
                onChange={handleToggle}
                className="switch-checkbox"
                id={'toggle-switch-'+switchId}
                type="checkbox"
            />
            <span className={`switch-button`} 
                style={{ 
                    width : (width/2-4)+'px',
                    height : (width/2-4)+'px',
                    borderRadius : (width/2-4)+'px',
                    '--toggle-distorted-width': width/2 + 2 + 'px',
                }}
            />
        </label>
    </div>
  )
}

export default ToggleButton