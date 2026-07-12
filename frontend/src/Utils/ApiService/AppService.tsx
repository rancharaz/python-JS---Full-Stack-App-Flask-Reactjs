type AppProps = {
  title: string;
};

const AppService = ({ title }: AppProps) => {
  return <div>{title}</div>;
};

export default AppService;