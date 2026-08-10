import Header from './components/Header';
import Footer from './components/Footer';
import PostList from './components/PostList';
import Sidebar from './components/Sidebar';
import Button from './components/Button';

function App() {
    return (
        <div className="app">
            <Header />
            <main>
                <h2>Welcome to CommunityHub</h2>
                <div className="content-layout">
                    <div className="posts">
                        <PostList />
                        <Button text="Load More" variant="secondary" />
                    </div>
                    <Sidebar />
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default App;