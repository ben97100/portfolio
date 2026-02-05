import { Component } from "react";
import "./ErrorBoundary.css";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-content">
            <div className="error-icon">💥</div>
            <h1 className="error-title">Oops ! Quelque chose s'est mal passé</h1>
            <p className="error-message">
              Une erreur inattendue est survenue. Ne t'inquiète pas, ça arrive aux meilleurs !
            </p>
            <div className="error-actions">
              <button className="btn btn--solid" onClick={this.handleReload}>
                🔄 Recharger la page
              </button>
              <button className="btn btn--ghost" onClick={this.handleGoHome}>
                🏠 Retour à l'accueil
              </button>
            </div>
            {process.env.NODE_ENV === "development" && this.state.error && (
              <details className="error-details">
                <summary>Détails de l'erreur (dev only)</summary>
                <pre>{this.state.error.toString()}</pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
