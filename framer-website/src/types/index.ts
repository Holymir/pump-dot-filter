export interface CustomComponentProps {
    title: string;
    onClick?: () => void;
}

export interface MotionConfig {
    initial: string;
    animate: string;
    exit: string;
}

export interface HomeProps {
    greeting: string;
}