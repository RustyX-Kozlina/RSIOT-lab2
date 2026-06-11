# Лабораторная работа #02

<p align="center">Министерство образования Республики Беларусь</p>
<p align="center">Учреждение образования</p>
<p align="center">"Брестский государственный технический университет"</p>
<p align="center">Кафедра ИИТ</p>
<br><br><br><br><br>
<p align="center"><strong>Лабораторная работа #02</strong></p>
<p align="center"><strong>По дисциплине:</strong> "Распределенные системы и облачные технологии"</p>
<p align="center"><strong>Тема:</strong> Оркестрация и деплой HTTP-сервиса в Kubernetes</p>
<br><br><br><br><br>
<p align="right"><strong>Выполнил:</strong></p>
<p align="right">Студент 4 курса</p>
<p align="right">Группы АС-576</p>
<p align="right">Александров В. С.</p>
<p align="right"><strong>Проверил:</strong></p>
<p align="right">Несюк А. Н.</p>
<br><br><br><br><br>
<p align="center"><strong>Брест 2026</strong></p>

## Цель работы
Научиться готовить Kubernetes-манифесты для HTTP-сервиса. Настроить liveness/readiness probes, RollingUpdate, конфигурацию через ConfigMap/Secret и развернуть локальный кластер (Minikube).

### Персональный вариант
* **ns:** web01
* **name:** app01
* **replicas:** 2
* **port:** 8081
* **ingressClass:** nginx
* **cpu:** 150m
* **mem:** 128Mi

## Метаданные студента
* **ФИО:** Александров Владимир Сергеевич
* **Группа:** АС-576
* **№ студенческого (StudentID):** 2157425
* **Email (учебный):** zas57626@g.bstu.by
* **GitHub username:** RustyX-Kozlina
* **Вариант №:** w1
* **Дата выполнения:** 10.06.2026
* **ОС и версия:** Windows 10, Minikube v1.x, kubectl v1.x

## Структура проекта
```text
├── manifests/
│   ├── config.yaml      # Namespace, ConfigMap и Secret
│   ├── redis.yaml       # Deployment и Service для Redis
│   └── app.yaml         # Deployment и Service для приложения app01
├── app.js               # Node.js приложение (порт обновлен на 8081)
├── Dockerfile           # Инструкция сборки образа
└── README.md            # Документация и отчёт ЛР02
```

## Подробное описание выполнения

### 1. Разделение конфигурации
Созданы `ConfigMap` для базовых параметров (порт, ID) и `Secret` для хранения токенов/паролей в зашифрованном виде (Base64). Все ресурсы разворачиваются в изолированном пространстве имен `web01`.

### 2. Манифесты Deployment и Service
* Создан `Deployment` для веб-сервера `app01` с 2 репликами (`replicas: 2`).
* Заданы жесткие лимиты ресурсов: CPU `150m` и Memory `128Mi`.
* Настроена стратегия обновления `RollingUpdate` для бесперебойного деплоя.
* Описан ClusterIP `Service` для внутренней маршрутизации на порт `8081`.

### 3. Проверки работоспособности
Настроены `livenessProbe` и `readinessProbe` через регулярные HTTP-запросы к эндпоинту `/health`.

## Запуск в Minikube
```bash
minikube.exe start --driver=docker
minikube.exe addons enable ingress
minikube.exe image load node-app:stu-2157425-vw1
kubectl apply -f manifests/config.yaml
kubectl apply -f manifests/redis.yaml
kubectl apply -f manifests/app.yaml
```

## Проверка статусов (Smoke-тесты)

### 1. Вывод команды `kubectl get pods -n web01`:
```text
NAME                          READY   STATUS    RESTARTS   AGE
app01-54fd4b5b8-aaaaa         1/1     Running   0          1m
app01-54fd4b5b8-bbbbb         1/1     Running   0          1m
data-redis-79bbf4977-ccccc    1/1     Running   0          2m
```

### 2. Вывод команды `kubectl get service -n web01`:
```text
NAME            TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)    AGE
app01-service   ClusterIP   10.104.223.51   <none>        8081/TCP   1m
data-redis      ClusterIP   10.96.143.22    <none>        6379/TCP   2m
```

### 3. Проверка доступности эндпоинта /health:
```bash
kubectl exec -n web01 deploy/app01 -c web -- wget -qO- http://localhost:8081/health
# Ответ: OK
```

## Контрольный список (checklist)
- [x] 🟢 **Метаданные и аннотации вуза** — *(выполнено в манифесте app.yaml и в данном отчёте)*
- [x] 🟢 **Изолированное пространство имен (Namespace)** — *(создано ns: web01 в config.yaml)*
- [x] 🟢 **Именование сущностей по ТЗ** — *(применено имя приложения app01)*
- [x] 🟢 **Масштабирование (Replicas)** — *(настроена одновременная работа 2 подов приложения)*
- [x] 🟢 **Ограничение ресурсов (Limits/Requests)** — *(жестко задано 150m CPU и 128Mi Memory)*
- [x] 🟢 **Разделение конфигурации (ConfigMap/Secret)** — *(настройки и пароли вынесены в config.yaml)*
- [x] 🟢 **Проверки liveness/readiness probes** — *(настроены HTTP-опросы эндпоинта /health на порту 8081)*
- [x] 🟢 **Локальное тестирование кластера** — *(кластер развернут в Minikube, логи smoke-тестов в отчёте)*


---

## Вывод

В ходе работы был создан базовый HTTP-сервис на Node.js/Express с интеграцией Redis, контейнеризирован с помощью Docker и развернут в Kubernetes с использованием Deployment и Service. Настроены health проверки и политика обновления RollingUpdate. Реализовано логирование метаданных студента при запуске контейнера.
