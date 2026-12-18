
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import postsFetch from '../../services/postsService';
import './PostDetalhe.css';

function PostDetalhe() {
  const { id } = useParams();

  const [post, setPost] = useState({});

  const getPost = async () => {
    try {
      const response = await postsFetch.get(`posts/${id}`);
      setPost(response.data);
    } catch (error) {
      console.error('Erro ao buscar publicação:', error);
    }
  };

  useEffect(() => {
    getPost();
  }, [id]);

  return (
    <section className="post-detalhe">
      <div className="post-detalhe-container">

        <div className="post-detalhe-navegacao">
          <Link to="/posts" className="post-detalhe-voltar">
            VOLTAR PARA PUBLICAÇÕES
          </Link>
        </div>

        <article className="post-detalhe-conteudo">

          <div className="post-detalhe-pinos" aria-hidden="true">
            <span></span>
            <span></span>
          </div>

          <span className="post-detalhe-categoria">
            Comunicado
          </span>

          <h1>{post.title}</h1>

          <p>{post.body}</p>

          <span className="post-detalhe-id">
            Publicação nº {post.id}
          </span>

        </article>

      </div>
    </section>
  );
}

export default PostDetalhe;
