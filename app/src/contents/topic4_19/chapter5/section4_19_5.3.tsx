import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FeynmanKac() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">偏微分方程式の解を、ランダムに動く粒子の平均として表せることがあります。熱方程式の解が、出発点から拡散した粒子が出会う初期値の平均であるというのが、最も簡単な例です。</p>

            <p className="leading-relaxed">この対応は両方向に役立ちます。偏微分方程式の知識から期待値を計算できますし、模擬実験で期待値を計算すれば偏微分方程式の解が近似できます。高次元の問題では後者が特に有力です。この節では、ポテンシャルと外力をもつ一般の形を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ファインマン・カッツの公式</h2>

            <p className="leading-relaxed"><InlineMath math="L f = b f' + \sigma^2 f''/2" /> とします。終端時刻 <InlineMath math="T" /> の値を与えて、時間をさかのぼって解く形の方程式を考えます。</p>

            <BlockMath math="\partial_t u + L u - V u + g = 0, \qquad u(T, x) = f(x)" />

            <ContentBox type="theorem" title="Theorem 5.3-1 (ファインマン・カッツの公式)">
                <p><InlineMath math="b, \sigma" /> はリプシッツ連続で線形増大条件を満たし、<InlineMath math="V" /> は下に有界な連続関数、<InlineMath math="g" /> は有界な連続関数とする。<InlineMath math="u" /> が <InlineMath math="t < T" /> で <InlineMath math="C^{1,2}" /> 級、<InlineMath math="t = T" /> まで連続で有界な解ならば、時刻 <InlineMath math="t" /> に <InlineMath math="x" /> から出発する解 <InlineMath math="X" /> と <InlineMath math="\displaystyle D_s = \exp(-\int_t^s V(X_r) dr)" /> により次が成り立つ。</p>
                <BlockMath math="u(t,x) = E\Big[ D_T f(X_T) + \int_t^T D_s g(X_s) \, ds \Big]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y_s = D_s u(s, X_s)" /> に伊藤の公式と積の公式を使うと、方程式より</p>
                <BlockMath math="dY_s = -D_s g(X_s) \, ds + D_s \sigma(X_s) \partial_x u \, dB_s" />
                <p className="mt-2">となる。<InlineMath math="|X|" /> が <InlineMath math="n" /> に達する時刻と <InlineMath math="T - \varepsilon" /> の小さいほうで停止すると、確率積分の平均は <InlineMath math="0" /> である。<InlineMath math="D" />、<InlineMath math="u" />、<InlineMath math="g" /> は有界だから、<InlineMath math="n \to \infty" />、<InlineMath math="\varepsilon \to 0" /> として主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="V" /> は粒子が消滅していく割合、<InlineMath math="g" /> は途中で受け取る量と解釈できます。とくに両方が <InlineMath math="0" /> の場合が、次の公式です。</p>

            <ContentBox type="example" title="Example 5.3-1 (余弦関数の場合)">
                <p><InlineMath math="L = \frac{1}{2} \partial_{xx}" />、<InlineMath math="f = \cos" /> では <InlineMath math="u = e^{-(T-t)/2} \cos x" /> が解である。実際 <InlineMath math="\partial_t u = u/2" />、<InlineMath math="\partial_{xx} u / 2 = -u/2" /> となる。公式は <InlineMath math="E \cos(x + B_{T-t}) = e^{-(T-t)/2} \cos x" /> を与え、正規分布の特性関数の計算と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">定理は解の存在を仮定しています。熱方程式の場合には、逆に期待値が解になることを直接示せます。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (コルモゴロフの後退方程式)">
                <p><InlineMath math="f" /> を有界連続とし、<InlineMath math="u(t,x) = E f(x + B_{T - t})" /> とする。<InlineMath math="u" /> は <InlineMath math="t < T" /> で滑らかで、次が成り立つ。</p>
                <BlockMath math="\partial_t u + \frac{1}{2} \partial_{xx} u = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u(t,x)" /> は <InlineMath math="f(y)" /> と熱核 <InlineMath math="p(T-t, y-x)" /> の積の積分である。熱核の導関数は、<InlineMath math="t < T" /> の範囲で局所一様に可積分な関数で抑えられるので、積分の中で微分できる。熱核は <InlineMath math="\partial_t p = \partial_{yy} p / 2" /> を満たすので、主張を得る。<InlineMath math="t \to T" /> で <InlineMath math="u \to f" /> も有界収束定理から分かる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有界でない初期値でも、簡単な場合には直接確かめられます。</p>

            <ContentBox type="example" title="Example 5.3-2 (2乗の期待値)">
                <p><InlineMath math="f(x) = x^2" /> は有界ではないが、<InlineMath math="u = x^2 + (T - t)" /> は方程式を満たし、<InlineMath math="E (x + B_{T-t})^2" /> に一致する。多項式の増大でも、裾の積分が収束するので同じ議論ができる。</p>
            </ContentBox>

            <p className="leading-relaxed">公式は、増大の遅い関数であれば、有界性を緩めても使えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">境界値問題</h2>

            <p className="leading-relaxed">時間のかわりに、領域から出る時刻を使うと、定常の方程式の解が表せます。</p>

            <ContentBox type="proposition" title="Proposition 5.3-2 (区間からの脱出確率)">
                <p><InlineMath math="[a,b]" /> の近くで <InlineMath math="b, \sigma" /> がリプシッツ連続で、出発点 <InlineMath math="x \in (a,b)" /> の解が区間を出る時刻 <InlineMath math="\tau" /> が確率 <InlineMath math="1" /> で有限とする。<InlineMath math="u \in C^2[a,b]" /> が <InlineMath math="L u = 0" />、<InlineMath math="u(a) = 0" />、<InlineMath math="u(b) = 1" /> を満たすならば次が成り立つ。</p>
                <BlockMath math="u(x) = P(X_\tau = b)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>伊藤の公式より、<InlineMath math="u(X_{\min(t, \tau)})" /> はドリフトをもたない。被積分関数は区間の上で有界だから、有界なマルチンゲールである。<InlineMath math="t \to \infty" /> として <InlineMath math="u(x) = E u(X_\tau)" /> を得る。右辺は <InlineMath math="P(X_\tau = b)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な係数で、方程式を解いてみます。</p>

            <ContentBox type="example" title="Example 5.3-3 (ドリフトをもつブラウン運動)">
                <p><InlineMath math="dX = \mu \, dt + dB" />（<InlineMath math="\mu \neq 0" />）で区間 <InlineMath math="(0, c)" /> を考える。<InlineMath math="\mu u' + u''/2 = 0" /> を解くと</p>
                <BlockMath math="u(x) = \frac{1 - e^{-2 \mu x}}{1 - e^{-2 \mu c}}" />
                <p className="mt-2">となる。<InlineMath math="\mu > 0" /> が大きいほど、右端に出る確率は <InlineMath math="1" /> に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">この公式の名前には、物理学の背景があります。</p>

            <ContentBox type="remark" title="経路積分との関係">
                <p>ファインマンは量子力学の解を、すべての道にわたる和として表しました。その時間を虚数にした形を数学的に厳密にしたのがカッツの公式で、和はウィーナー測度についての積分になります。</p>
            </ContentBox>

            <p className="leading-relaxed">確率と偏微分方程式の対応は、確率解析の最も有用な成果の1つです。</p>

            <p className="leading-relaxed">表示の公式の証明は、解があると仮定して伊藤の公式を使うだけの短いものです。難しさは解の存在と滑らかさの側にあり、そこは偏微分方程式の理論が受け持ちます。逆に、期待値を弱い意味の解と定める立場もあります。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>放物型方程式の解は、割引した終端値と外力の期待値で表せる。</li>
                    <li>熱方程式では、期待値が実際に解になる。</li>
                    <li>境界値問題の解は、脱出する位置の分布を与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
