// import { Navigate } from "react-router-dom";
// import {useSelector} from "react-redux";
//
// const ProtectedRoute = ({ element: Element, rolesAllowed }) => {
//     const currentUser = useSelector(state => state.currentUser);
//
//     if (!currentUser) {
//         return <Navigate to="/login" replace />;
//     }
//
//     const userRoles = currentUser.role || []; // e.g., ["USER"]
//
//     const hasAccess = rolesAllowed.some(role => userRoles.includes(role));
//     if (!hasAccess) {
//         return <Navigate to="/unauthorized" replace />;
//     }
//
//     return <Element />;
// };
//
// export default ProtectedRoute;
