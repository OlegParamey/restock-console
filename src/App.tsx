import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import WorkingList from './pages/WorkingList/WorkingList';
import ProductPage from './pages/ProductPage/ProductPage';

export default function App() {
	return (
		<Routes>
			<Route element={<Layout />}>
				<Route index element={<Navigate to="/products" replace />} />
				<Route path="/products" element={<WorkingList />} />
				<Route path="/product/:id" element={<ProductPage />} />
				<Route path="*" element={<Navigate to="/products" replace />} />
			</Route>
		</Routes>
	);
}
