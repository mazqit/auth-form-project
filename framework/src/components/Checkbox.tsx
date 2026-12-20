interface CheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const Checkbox = ({ id, label, checked, onChange }: CheckboxProps) => (
  <label className="checkbox" htmlFor={id}>
    <input
      className="checkbox__input"
      id={id}
      name={id}
      type="checkbox"
      checked={checked}
      onChange={(event) => {
        onChange(event.target.checked);
      }}
    />
    <span className="checkbox__box" aria-hidden="true" />
    <span className="checkbox__label">{label}</span>
  </label>
);
