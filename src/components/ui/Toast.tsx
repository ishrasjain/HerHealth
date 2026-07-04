type ToastProps = {
  show: boolean;
  message: string;
};

const Toast = ({ show, message }: ToastProps) => {
  if (!show) return null;

  return (
    <div className="fixed right-8 top-8 z-50 animate-bounce">

      <div className="rounded-3xl bg-gradient-to-r from-pink-500 to-pink-400 px-8 py-5 text-white shadow-2xl">

        <div className="text-center">

          <div className="text-3xl">
            💖
          </div>

          <p className="mt-2 text-lg font-semibold">
            {message}
          </p>

        </div>

      </div>

    </div>
  );
};

export default Toast;