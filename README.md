# Лабораторная работа 02. Деплой HTTP-сервиса в Kubernetes

## Метаданные студента
* **ФИО:** Александров Владимир Сергеевич
* **Группа:** АС-576
* **№ студенческого (StudentID):** 2157425
* **Email:** zas57626@g.bstu.by
* **GitHub username:** RustyX-Kozlina
* **Вариант №:** w1
* **Дата выполнения:** 10.06.2026
* **ОС:** Windows 10
* **Версии софта:** Docker Desktop 25.x, Minikube v1.x, kubectl v1.x

---

## Инструкция по запуску манифестов

1. **Запуск локального кластера Minikube с поддержкой Nginx Ingress:**
   ```bash
   minikube start --driver=docker
   minikube addons enable ingress
   ```

2. **Загрузка локального Docker-образа в кластер:**
   ```bash
   minikube image load node-app:stu-2157425-vw1
   ```

3. **Применение Kubernetes-манифестов:**
   ```bash
   kubectl apply -f manifests/config.yaml
   ```
   ```bash
   kubectl apply -f manifests/redis.yaml
   ```
   ```bash
   kubectl apply -f manifests/app.yaml
   ```

---

## Проверка статусов (Smoke-тесты)

### 1. Вывод команды `kubectl get pods -n web01`:
```text
NAME                         READY   STATUS    RESTARTS   AGE
app01-796b96fc8c-7trsr       1/1     Running   0          6m51s
app01-796b96fc8c-qntzn       1/1     Running   0          6m51s
data-redis-c46d5dffc-h4w4k   1/1     Running   0          8m23s
```

### 2. Вывод команды `kubectl get service -n web01`:
```text
NAME            TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)    AGE
app01-service   ClusterIP   10.109.218.74   <none>        8081/TCP   8m1s
data-redis      ClusterIP   10.104.44.37    <none>        6379/TCP   9m33s
```

### 3. Проверка доступности HTTP-эндпоинта здоровья:
```bash
kubectl exec -n web01 deploy/app01 -c web -- wget -qO- http://localhost:8081/health
OK
```
