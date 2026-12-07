import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DifferentialOperatorMethod() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">定数係数の非斉次方程式の特殊解は、微分する操作 <InlineMath math="D = d/dx" /> を文字のように扱うと、手早く計算できます。本節では、この微分演算子法と、それが正当である理由を学びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分演算子の多項式</h2>
            <p className="leading-relaxed"><InlineMath math="P(t)" /> を定数係数の多項式とすると、<InlineMath math="P(D)" /> という操作が定まります。定数係数なので、多項式の積と因数分解がそのまま成り立ちます。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (微分演算子と逆演算子)">
                <p><InlineMath math="P(t) = t^n + a_1 t^{n-1} + \cdots + a_n" /> に対し、次の<b>微分演算子（differential operator）</b>を定める。</p>
                <BlockMath math="P(D) y = y^{(n)} + a_1 y^{(n-1)} + \cdots + a_n y" />
                <p>方程式 <InlineMath math="P(D) y = r(x)" /> の特殊解の1つを <InlineMath math="\dfrac{1}{P(D)} r(x)" /> と書き、<InlineMath math="1/P(D)" /> を<b>逆演算子（inverse operator）</b>という。特殊解は一意でないので、この記号は斉次方程式の解の差を除いて定まる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (最も簡単な逆演算子)">
                <p><InlineMath math="\dfrac{1}{D} r(x)" /> は <InlineMath math="r" /> の原始関数である。<InlineMath math="\dfrac{1}{D - a} r(x)" /> は <InlineMath math="y' - a y = r" /> の解なので、1階線形方程式の解の公式より次のようになる。</p>
                <BlockMath math="\frac{1}{D - a} r = e^{ax} \int e^{-ax} r(x)\, dx" />
            </ContentBox>
            <p className="leading-relaxed">次の2つの公式が、この方法の中心です。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (指数関数に対する公式)">
                <p>任意の多項式 <InlineMath math="P" />、定数 <InlineMath math="\alpha" />、十分滑らかな関数 <InlineMath math="u" /> について次が成り立つ。</p>
                <BlockMath math="\begin{aligned} P(D) e^{\alpha x} &= P(\alpha) e^{\alpha x}, \\ P(D) \bigl( e^{\alpha x} u \bigr) &= e^{\alpha x} P(D + \alpha) u \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D e^{\alpha x} = \alpha e^{\alpha x}" /> を繰り返すと第1式を得る。積の微分より <InlineMath math="D (e^{\alpha x} u) = e^{\alpha x} (D + \alpha) u" /> である。これを繰り返すと <InlineMath math="D^k (e^{\alpha x} u) = e^{\alpha x} (D + \alpha)^k u" /> となる。係数をつけて足し合わせれば第2式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この命題から、右辺が指数関数のときの特殊解がすぐに書けます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (右辺が指数関数の場合)">
                <p><InlineMath math="P(t) = (t - \alpha)^m Q(t)" />、<InlineMath math="Q(\alpha) \neq 0" /> とする（<InlineMath math="m \geq 0" />）。このとき次は <InlineMath math="P(D) y = e^{\alpha x}" /> の解である。</p>
                <BlockMath math="y = \frac{x^m e^{\alpha x}}{m!\, Q(\alpha)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.2-1 より <InlineMath math="P(D) (e^{\alpha x} x^m) = e^{\alpha x} P(D + \alpha) x^m" /> である。<InlineMath math="P(D + \alpha) = Q(D + \alpha) D^m" /> であり、<InlineMath math="D^m x^m = m!" /> となる。定数に <InlineMath math="Q(D + \alpha)" /> を施すと、定数項 <InlineMath math="Q(\alpha)" /> 倍になる。よって <InlineMath math="P(D) (x^m e^{\alpha x}) = m!\, Q(\alpha) e^{\alpha x}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">三角関数は、複素指数関数の実部・虚部として扱います。</p>

            <ContentBox type="example" title="Example 5.2-2 (共鳴する場合)">
                <p><InlineMath math="y'' + y = \cos x" /> を解く。<InlineMath math="(D^2 + 1) y = e^{ix}" /> の解の実部をとればよい。<InlineMath math="P(t) = (t - i)(t + i)" /> なので <InlineMath math="m = 1" />、<InlineMath math="Q(i) = 2i" /> である。解は <InlineMath math="x e^{ix}/(2i)" /> で、その実部は <InlineMath math="\dfrac{x}{2} \sin x" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式と一般の右辺</h2>
            <p className="leading-relaxed">右辺が多項式のときは、逆演算子を <InlineMath math="D" /> のべき級数に展開します。多項式は何回か微分すると <InlineMath math="0" /> になるので、和は有限で終わります。</p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (右辺が多項式の場合)">
                <p><InlineMath math="P(0) \neq 0" /> とし、<InlineMath math="r" /> を <InlineMath math="k" /> 次の多項式とする。多項式 <InlineMath math="S(t)" /> が <InlineMath math="P(t) S(t) = 1 + t^{k+1} T(t)" />（<InlineMath math="T" /> は多項式）を満たすならば、<InlineMath math="y = S(D) r" /> は <InlineMath math="P(D) y = r" /> の解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P(D) S(D) r = r + T(D) D^{k+1} r" /> である。<InlineMath math="r" /> は <InlineMath math="k" /> 次なので <InlineMath math="D^{k+1} r = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="S" /> は、<InlineMath math="1/P(t)" /> の <InlineMath math="t = 0" /> でのテイラー展開を <InlineMath math="k" /> 次で打ち切ったものです。</p>

            <ContentBox type="example" title="Example 5.2-3 (多項式の右辺)">
                <p><InlineMath math="y'' - y' - 2y = x^2" /> を解く。<InlineMath math="1/(-2 - t + t^2)" /> を展開すると <InlineMath math="-1/2 + t/4 - 3 t^2/8 + \cdots" /> である。よって次を得る。</p>
                <BlockMath math="y = - \frac{x^2}{2} + \frac{x}{2} - \frac{3}{4}" />
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ヘヴィサイドの演算子法">
                <p>微分を文字のように扱う方法は、19世紀末にヘヴィサイドが電気回路の計算に使いました。当初は根拠が不明確でしたが、現在はラプラス変換や超関数によって正当化されています。ラプラス変換を使うと、初期条件も一緒に処理できます（3-4 フーリエ解析）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>定数係数の微分演算子は、多項式のように因数分解できる。</li>
                    <li>右辺が <InlineMath math="e^{\alpha x}" /> のとき、解は <InlineMath math="x^m e^{\alpha x} / (m! Q(\alpha))" /> である。</li>
                    <li>右辺が多項式のとき、<InlineMath math="1/P(D)" /> を <InlineMath math="D" /> のべきに展開して計算する。</li>
                    <li>三角関数は、複素指数関数の実部・虚部として扱う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
