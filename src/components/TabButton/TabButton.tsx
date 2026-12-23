import './TabButton.scss';

interface TabButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isActive: boolean;
}

export default function TabButton({children, isActive, ...props}: TabButtonProps) {

  return (
    <li>
      <button className={isActive ? 'active' : undefined} {...props}>{children}</button>
    </li>
  );
}