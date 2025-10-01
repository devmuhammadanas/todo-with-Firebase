import { ConfigProvider, theme, } from 'antd';
import '@ant-design/v5-patch-for-react-19';
import './App.scss';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle'
import AppRoutes from './Pages/AppRoutes';
import { useAuthContext } from './Context/Index';
import SacreenLoading from './Components/SacreenLoading/Index';

function App() {

 const {sacreenLoadind} = useAuthContext()

  return (
    <>
    <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm , token: { colorPrimary: '#134',}, }}>

      {sacreenLoadind? <SacreenLoading /> :    <AppRoutes />
}
  </ConfigProvider>
    </>
  );
}

export default App;
