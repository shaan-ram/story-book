export const CustomButton = ({label, color='red'}) => {
    return (
        <button style={{ padding: '10px 20px', backgroundColor: color, color: '#fff'}}>
        {label}
        </button>
    );
}
