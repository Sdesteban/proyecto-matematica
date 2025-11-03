// Espera a que todo el contenido HTML esté cargado
document.addEventListener('DOMContentLoaded', () => {

    /* =================================
    NUEVO: LÓGICA DE PESTAÑAS
    =================================
    */
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    tabLinks.forEach(link => {
        link.addEventListener('click', () => {
            const tabId = link.getAttribute('data-tab');

            // 1. Quita 'active' de todos los links y contenidos
            tabLinks.forEach(item => item.classList.remove('active'));
            tabContents.forEach(item => item.classList.remove('active'));

            // 2. Añade 'active' solo al link clickeado y al contenido correspondiente
            link.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });


    /* =================================
    LÓGICA DEL PMV 1 (FORTALEZA)
    (Sin cambios)
    =================================
    */

    const inputPassword = document.getElementById('password');
    if (inputPassword) {
        const divAnalisis = document.getElementById('analisis-detallado');
        const infoL = document.getElementById('info-l');
        const infoSet = document.getElementById('info-set');
        const infoN = document.getElementById('info-n');
        const divResultadoPuntaje = document.getElementById('resultado-puntaje');
        const divResultadoRiesgo = document.getElementById('resultado-riesgo');
        const divCalcPuntaje = document.getElementById('calc-puntaje');
        const divCalcRiesgo = document.getElementById('calc-riesgo');
        const typeLower = document.getElementById('type-lower');
        const typeUpper = document.getElementById('type-upper');
        const typeNumeric = document.getElementById('type-numeric');
        const typeSymbol = document.getElementById('type-symbol');

        inputPassword.addEventListener('input', () => {
            const password = inputPassword.value;
            if (password.length === 0) {
                divAnalisis.style.display = 'none';
                typeLower.classList.remove('active');
                typeUpper.classList.remove('active');
                typeNumeric.classList.remove('active');
                typeSymbol.classList.remove('active');
                return;
            }
            divAnalisis.style.display = 'block';
            const L = password.length;
            let setSize = 0;
            let setDesc = []; 
            if (/[a-z]/.test(password)) { setSize += 26; setDesc.push("min(26)"); typeLower.classList.add('active'); } else { typeLower.classList.remove('active'); }
            if (/[A-Z]/.test(password)) { setSize += 26; setDesc.push("MAY(26)"); typeUpper.classList.add('active'); } else { typeUpper.classList.remove('active'); }
            if (/\d/.test(password)) { setSize += 10; setDesc.push("num(10)"); typeNumeric.classList.add('active'); } else { typeNumeric.classList.remove('active'); }
            if (/[^a-zA-Z0-9]/.test(password)) { setSize += 32; setDesc.push("sim(32)"); typeSymbol.classList.add('active'); } else { typeSymbol.classList.remove('active'); }
            if (setSize === 0) setSize = 1;
            
            const N = Math.pow(setSize, L);
            
            const log10S = Math.log10(setSize);
            const puntaje = 10 * L * log10S;
            let puntajeClase = (puntaje < 80) ? "peligro" : "exito";
            let puntajeMsg = (puntaje < 80) ? "CLAVE DÉBIL. Riesgo Crítico." : (puntaje < 120) ? "CLAVE MEDIA. Aceptable." : "CLAVE FUERTE. Seguridad robusta.";
            const riesgo = 1000 / (L * L);
            let riesgoClase = (riesgo > 20) ? "peligro" : "exito";
            let riesgoMsg = (riesgo > 20) ? "RIESGO ALTO. Longitud insuficiente." : "RIESGO BAJO. Longitud aceptable.";
            
            infoL.textContent = L;
            infoSet.textContent = `${setSize} ( ${setDesc.join(' + ') || 'ninguno'} )`;
            infoN.textContent = N.toLocaleString('es-PE'); 
            
            divResultadoPuntaje.className = `resultado ${puntajeClase}`;
            divResultadoPuntaje.innerHTML = `<strong>Puntaje (Logarítmico): ${puntaje.toFixed(2)}</strong><p style="margin: 5px 0 0 0;">${puntajeMsg}</p>`;
            divCalcPuntaje.className = `math-calc ${puntajeClase}`;
            divCalcPuntaje.innerHTML = `<p><strong>Cálculo (Ejercicio 1):</strong></p><p>Fórmula: P(N) = 10 * L * log10(S)</p><p>P(N) = 10 * ${L} * ${log10S.toFixed(3)}</p><p><strong>P(N) = ${puntaje.toFixed(2)}</strong></p>`;
            divResultadoRiesgo.className = `resultado ${riesgoClase}`;
            divResultadoRiesgo.innerHTML = `<strong>Nivel de Riesgo (Racional): ${riesgo.toFixed(2)}</strong><p style="margin: 5px 0 0 0;">${riesgoMsg}</p>`;
            divCalcRiesgo.className = `math-calc ${riesgoClase}`;
            divCalcRiesgo.innerHTML = `<p><strong>Cálculo (Modelo Ejemplo Ej. 2):</strong></p><p>Fórmula: R(L) = 1000 / L<sup>2</sup></p><p>R(L) = 1000 / ${L*L}</p><p><strong>R(L) = ${riesgo.toFixed(2)}</strong></p>`;
        });
    }

    /* =================================
    LÓGICA DEL PMV 2 (CUSTODIA)
    (Sin cambios)
    =================================
    */

    // --- Elementos del DOM (PMV 2) ---
    const inputSecreto = document.getElementById('secreto');
    const inputUmbral = document.getElementById('umbral');
    const inputPartes = document.getElementById('partes');
    const btnDividir = document.getElementById('btn-dividir');
    const divAnalisisPMV2Dividir = document.getElementById('analisis-pmv2-dividir');
    const infoPolinomio = document.getElementById('info-polinomio');
    const listaPartes = document.getElementById('lista-partes');
    const riesgoDiv = document.getElementById('analisis-riesgo-colusion');
    const riesgoCalcDiv = document.getElementById('calc-riesgo-colusion');
    
    const textareaPartes = document.getElementById('partes-pegadas');
    const btnReconstruir = document.getElementById('btn-reconstruir');
    const divAnalisisPMV2Reconstruir = document.getElementById('analisis-pmv2-reconstruir');
    const secretoReconstruidoDiv = document.getElementById('secreto-reconstruido');
    const divCalcReconstruccion = document.getElementById('calc-reconstruccion');

    // --- Evento: Clic en "Generar Partes" (PMV 2) ---
    if (btnDividir) {
        btnDividir.addEventListener('click', () => {
            
            const S = parseFloat(inputSecreto.value);
            const k = parseInt(inputUmbral.value);
            const n = parseInt(inputPartes.value);

            if (isNaN(S) || isNaN(k) || isNaN(n)) { alert("Por favor, llena todos los campos (Secreto, Umbral, Partes)."); return; }
            if (k < 2) { alert("El Umbral (k) debe ser al menos 2."); return; }
            if (n < k) { alert("El número de Partes (n) debe ser mayor o igual al Umbral (k)."); return; }

            // 2. Generar Polinomio
            const coeficientes = [S]; 
            let polinomioStr = `P(x) = <b>${S}</b>`; 
            for (let i = 1; i < k; i++) {
                const a = (i === 1) ? 8 : (i === 2) ? 2 : (Math.floor(Math.random() * 19) + 1);
                coeficientes.push(a);
                polinomioStr += ` + <b>${a}</b>x<sup>${i}</sup>`;
            }
            infoPolinomio.innerHTML = `<p><strong>Polinomio Generado (Grado ${k-1}):</strong></p><p>${polinomioStr}</p>`;

            // 3. Calcular Partes
            listaPartes.innerHTML = ""; 
            for (let x = 1; x <= n; x++) {
                let y = 0.0;
                for (let i = 0; i < coeficientes.length; i++) {
                    y += coeficientes[i] * Math.pow(x, i);
                }
                const li = document.createElement('li');
                li.innerHTML = `Parte ${x} (Punto x=${x}): <strong>Y = ${y}</strong>`;
                listaPartes.appendChild(li);
            }

            // 4. Calcular Riesgo de Colusión
            const R_n = 5 * n; 
            riesgoDiv.innerHTML = `<strong>Análisis de Riesgo de Colusión (Ej. 5):</strong> <strong>Riesgo = ${R_n.toFixed(0)}</strong>`;
            riesgoCalcDiv.innerHTML = `<p>Política (Regla 1): k(n) = n - 2</p><p>Riesgo (Regla 2): R(k) = 5k + 10</p><p><strong>Modelo Compuesto: R(n) = 5(n - 2) + 10 = 5n</strong></p><p>Cálculo: R(${n}) = 5 * ${n} = <strong>${R_n.toFixed(0)}</strong></p>`;
            
            divAnalisisPMV2Dividir.style.display = 'block';
        });
    }

    // --- Evento: Clic en "Reconstruir Secreto" (PMV 2) ---
    if (btnReconstruir) {
        btnReconstruir.addEventListener('click', () => {
            const lineas = textareaPartes.value.trim().split('\n');
            const partes = [];
            
            divCalcReconstruccion.style.display = 'none';

            try {
                lineas.forEach(linea => {
                    if (linea.trim() === "") return;
                    const match = linea.match(/(\d+)[,:\s]+(-?[\d.]+)/); 
                    if (!match) throw new Error(`Formato inválido en línea: "${linea}"`);
                    partes.push({ x: parseFloat(match[1]), y: parseFloat(match[2]) });
                });

                if (partes.length < 2) {
                    throw new Error("Necesitas al menos 2 partes para reconstruir.");
                }
                
                // 2. Aplicar Interpolación de Lagrange
                let secreto = 0.0;
                const k = partes.length;
                let mathSteps = []; 

                for (let j = 0; j < k; j++) {
                    let num = 1.0; 
                    let den = 1.0; 

                    for (let i = 0; i < k; i++) {
                        if (i !== j) {
                            num = num * (0.0 - partes[i].x);
                            den = den * (partes[j].x - partes[i].x);
                        }
                    }
                    
                    const L_j_0 = num / den; 
                    secreto = secreto + (partes[j].y * L_j_0);

                    let y_j_simple = partes[j].y.toFixed(0);
                    let L_j_0_simple = L_j_0.toFixed(3);
                    let total_simple = (partes[j].y * L_j_0).toFixed(0);

                    mathSteps.push(`<li>Paso ${j+1}: Y(${partes[j].x}) * L${j}(0) = ${y_j_simple} * ${L_j_0_simple} = ${total_simple}</li>`);
                }
                
                const secretoFinal = Math.round(secreto); 

                // 3. Mostrar Resultado
                secretoReconstruidoDiv.className = "resultado exito";
                secretoReconstruidoDiv.innerHTML = `<strong>Secreto Numérico Recuperado (S): ${secretoFinal}</strong>`;
                
                // 4. Mostrar Matemática
                divCalcReconstruccion.className = "math-calc exito";
                divCalcReconstruccion.innerHTML = `
                    <p><strong>Proceso (Interpolación de Lagrange):</strong></p>
                    <p>Se calcula P(0) [El Secreto] usando los ${k} puntos:</p>
                    <p>Fórmula: S = Σ [ y_j * L_j(0) ]</p>
                    <ul>
                        ${mathSteps.join('')}
                    </ul>
                    <p><strong>S (Suma Total) = ${secretoFinal}</strong></p>
                `;
                divCalcReconstruccion.style.display = 'block';
                divAnalisisPMV2Reconstruir.style.display = 'block';

            } catch (e) {
                // Mostrar error
                secretoReconstruidoDiv.className = "resultado peligro";
                secretoReconstruidoDiv.innerHTML = `<strong>Error: ${e.message}</strong>`;
                divCalcReconstruccion.style.display = 'none';
                divAnalisisPMV2Reconstruir.style.display = 'block';
            }
        });
    }

}); // --- FIN DEL DOMContentLoaded ---