# node-app-ci-cd

End-to-End DevSecOps CI/CD Pipeline using Jenkins, Docker, AWS EKS, Terraform, SonarQube, Snyk, Prometheus, and Grafana.

---

## 📌 Project Overview

The Jenkins pipeline automates the build, containerization, and deployment of a Node.js application.  
The application is packaged as a Docker image, securely pushed to Amazon ECR, and deployed to a Kubernetes (EKS) cluster using predefined manifests.

Before deployment, the pipeline incorporates **Snyk** security scanning to identify vulnerabilities in both the application dependencies and container image, ensuring that only secure artifacts are released.

The deployment process also includes the installation of Prometheus and Grafana monitoring via Helm to provide observability and operational insight into the Kubernetes cluster.

---

## 📍 Project Status

This project is complete and archived.  
All cloud resources were destroyed after validation to prevent ongoing costs.

---

## 🧱 Architecture

GitHub → Jenkins → SonarQube → Docker → Snyk → AWS ECR → Kubernetes (EKS) → Monitoring

---

## 🔐 Security & Quality Gates

- SonarQube Quality Gate enforcement in Jenkins
- Snyk container vulnerability blocking (HIGH and CRITICAL)
- Continuous container vulnerability monitoring with Snyk

> **Note:** SonarQube Quality Gates are enforced in the Jenkins pipeline.  
> A screenshot was not captured during the final successful run, but the  
> Quality Gate stage is implemented and blocks the pipeline on failure.

---

## 📊 Kubernetes Cluster Monitoring (Grafana)

Grafana dashboards were successfully deployed using the  
**kube-prometheus-stack** Helm chart.

On the AWS Free Tier single-node EKS cluster, Prometheus could not be scheduled  
due to VPC CNI pod density limits, resulting in dashboards displaying **“No data”**.

This behavior is expected on resource-constrained clusters.  
In a production setup, this would be resolved by scaling node capacity or  
reducing the monitoring component footprint.

---

## ⚙️ Tech Stack

- Jenkins
- Docker
- Terraform
- AWS (EKS, ECR, VPC)
- Kubernetes
- SonarQube
- Snyk
- Prometheus & Grafana

---

## 📸 Screenshots

See the `/screenshots` directory for pipeline runs, security scans,  
Kubernetes resources, and application access.

---

## 🧹 Cost Management

All infrastructure was destroyed after testing using:

- `terraform destroy`
- Helm cleanup for monitoring components

This ensures AWS Free Tier cost safety.

---

## 🏷️ Release

**v1.0-capstone**

