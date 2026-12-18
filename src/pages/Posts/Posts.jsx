
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import postsFetch from '../../services/postsService';
import './Posts.css';

function Posts() {
  const [posts, setPosts] = useState([]);

  const getPosts = async () => {
    try {
      const response = await postsFetch.get('posts', {
        params: {
          _limit: 6
        }
      });

      setPosts(response.data);
    } catch (error) {
      console.error('Erro ao buscar posts:', error);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <section className="posts">

      <header className="posts-introducao">
        <div className="posts-introducao-texto">
          <span className="posts-etiqueta">FIQUE POR DENTRO</span>

          <h1>Novidades da Arena.</h1>

          <p>
            Acompanhe as novidades, comunicados e informações
            sobre as atividades esportivas.
          </p>
        </div>
      </header>

      <div className="posts-container">

        {posts.length === 0 ? (
          <p className="posts-status">Carregando publicações...</p>
        ) : (
          <div className="posts-lista">

            {posts.map((post) => (
              <Link
                to={`/posts/${post.id}`}
                className="post-card"
                key={post.id}
              >
                <span className="post-pin" aria-hidden="true"></span>
                <span className="post-categoria">Comunicado</span>
                <h2>{post.title}</h2>
                <p>{post.body}</p>
              </Link>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default Posts;
