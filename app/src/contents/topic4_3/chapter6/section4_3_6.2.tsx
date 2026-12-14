import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PropertiesOfThetaFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">テータ関数は整関数なので、定数でない限り二重周期はもてません。しかし周期を足すと簡単な因子がつくだけという、準周期性をもちます。本節では、準周期性から零点と恒等式を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">周期 <InlineMath math="1" /> の方向では、各関数は符号を除いて元に戻ります。一方、周期 <InlineMath math="\tau" /> の方向では、指数関数の因子が現れます。零点をもたない因子なので、零点の位置の議論には影響しません。まず、この変換の規則を確かめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">準周期性と零点</h2>

            <ContentBox type="theorem" title="Theorem 6.2-1 (準周期性)">
                <p><InlineMath math="\lambda(v) = q^{-1}e^{-2\pi iv}" /> とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \theta_1(v+1) &= -\theta_1(v), &\theta_1(v+\tau) &= -\lambda\theta_1(v) \\ \theta_2(v+1) &= -\theta_2(v), &\theta_2(v+\tau) &= \lambda\theta_2(v) \\ \theta_3(v+1) &= \theta_3(v), &\theta_3(v+\tau) &= \lambda\theta_3(v) \\ \theta_4(v+1) &= \theta_4(v), &\theta_4(v+\tau) &= -\lambda\theta_4(v) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v \to v + 1" /> は級数の各項の符号を調べればよい。<InlineMath math="\theta_3" /> では</p>
                <BlockMath math="\theta_3(v + \tau) = \sum q^{n^2 + 2n}e^{2n\pi iv} = q^{-1}\sum q^{(n+1)^2}e^{2n\pi iv}" />
                <p>となり、添字をずらすと <InlineMath math="\lambda\theta_3(v)" /> である。他の3つは Proposition 6.1-1 を使ってこの式に帰着する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">因子 <InlineMath math="\lambda" /> は零点をもたないので、零点の配置は格子 <InlineMath math="\mathbb{Z} + \tau\mathbb{Z}" /> で周期的です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (零点の位置)">
                <p>各テータ関数の零点はすべて1位で、<InlineMath math="\mathbb{Z} + \tau\mathbb{Z}" /> を法として次の1点である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\theta_1" /> の零点は <InlineMath math="0" /> である。</li>
                    <li><InlineMath math="\theta_2" /> の零点は <InlineMath math="1/2" /> である。</li>
                    <li><InlineMath math="\theta_3" /> の零点は <InlineMath math="(1 + \tau)/2" /> である。</li>
                    <li><InlineMath math="\theta_4" /> の零点は <InlineMath math="\tau/2" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零点を避けた周期平行四辺形の周で <InlineMath math="\theta_3'/\theta_3" /> を積分する。左右の辺は打ち消し合う。<InlineMath math="\theta_3'/\theta_3" /> は <InlineMath math="v \to v + \tau" /> で <InlineMath math="-2\pi i" /> だけ変化するので、上下の辺の寄与は <InlineMath math="2\pi i" /> となる。よって零点はちょうど1個である。他の関数も同じ計算で1個である。<InlineMath math="\theta_1" /> は奇関数だから零点は <InlineMath math="0" /> で、残りは Proposition 6.1-1 のずらしから決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">4つの関数の零点は、格子の原点と3つの半周期にちょうど分かれています。これは、ワイエルシュトラスの理論で <InlineMath math="\wp'" /> の零点が3つの半周期だったことと対応しています。</p>

            <p className="leading-relaxed">零点の位置から、ただちに次のことがわかります。</p>

            <ContentBox type="example" title={<span>Example 6.2-1 (テータ定数は <InlineMath math="0" /> でない)</span>}>
                <p><InlineMath math="v = 0" /> は <InlineMath math="\theta_2, \theta_3, \theta_4" /> の零点でないので、3つのテータ定数は <InlineMath math="0" /> にならない。これはすべての <InlineMath math="\tau \in \mathbb{H}" /> で成り立つ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">値 <InlineMath math="v = 0" /> でのテータ関数の値は、テータ定数と呼ばれ、<InlineMath math="\tau" /> だけの関数です。以後の公式の多くは、この定数を係数にもちます。<InlineMath math="0" /> にならないことが、割り算を行うときの保証になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">2乗の間の恒等式</h2>
            <p className="leading-relaxed">同じ準周期性をもつ整関数の空間は有限次元です。これが恒等式の源になります。</p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (次元の上限)">
                <p>正の整数 <InlineMath math="m" /> に対し、<InlineMath math="f(v + 1) = f(v)" /> と <InlineMath math="f(v + \tau) = \lambda(v)^mf(v)" /> を満たす整関数の空間は、次元が <InlineMath math="m" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> は周期 <InlineMath math="1" /> をもつので、<InlineMath math="w = e^{2\pi iv}" /> の <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上の正則関数とみなせる。そのローラン展開より <InlineMath math="\displaystyle f = \sum c_ne^{2n\pi iv}" /> と書ける。第2の条件の両辺の係数を比べると <InlineMath math="c_{n+m} = q^{m + 2n}c_n" /> となる。よって <InlineMath math="f" /> は <InlineMath math="c_0, \ldots, c_{m-1}" /> で決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題を、テータ関数の2乗に適用します。</p>

            <ContentBox type="theorem" title="Theorem 6.2-3 (2乗の関係式)">
                <p>次の恒等式が成り立つ。</p>
                <BlockMath math="\begin{aligned} \theta_2^2\,\theta_4(v)^2 &= \theta_4^2\,\theta_2(v)^2 + \theta_3^2\,\theta_1(v)^2 \\ \theta_4^2\,\theta_4(v)^2 &= \theta_3^2\,\theta_3(v)^2 - \theta_2^2\,\theta_2(v)^2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>4つの2乗はすべて <InlineMath math="m = 2" /> の条件を満たす。<InlineMath math="\theta_2^2(v)" /> と <InlineMath math="\theta_1^2(v)" /> は零点が異なるので1次独立で、Lemma 6.2-1 より基底になる。<InlineMath math="\theta_4(v)^2 = a\theta_2(v)^2 + b\theta_1(v)^2" /> に <InlineMath math="v = 0, 1/2" /> を代入すると係数が決まり、第1式を得る。第2式は <InlineMath math="\theta_4(v)^2 = a\theta_3(v)^2 + b\theta_2(v)^2" /> とおき、<InlineMath math="v = 1/2" /> と <InlineMath math="v = (1+\tau)/2" /> を代入して係数を定める。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">第2式に <InlineMath math="v = 0" /> を代入すると、テータ定数の間の関係が得られます。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (ヤコビの恒等式)">
                <p>テータ定数について次が成り立つ。</p>
                <BlockMath math="\theta_3^4 = \theta_2^4 + \theta_4^4" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.2-3 の第2式で <InlineMath math="v = 0" /> とすると <InlineMath math="\theta_4^4 = \theta_3^4 - \theta_2^4" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="q" /> の級数としては、まったく自明でない等式です。</p>

            <ContentBox type="example" title="Example 6.2-2 (最初の項の確認)">
                <p><InlineMath math="\theta_3^4 = 1 + 8q + \cdots" />、<InlineMath math="\theta_4^4 = 1 - 8q + \cdots" /> で、<InlineMath math="\theta_2^4 = 16q + \cdots" /> である。1次の項で両辺は一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">2乗の間の恒等式は、三角関数の <InlineMath math="\cos^2 + \sin^2 = 1" /> にあたる関係です。次章でヤコビの楕円関数を定義すると、この恒等式がそのまま <InlineMath math="\mathrm{sn}" />、<InlineMath math="\mathrm{cn}" />、<InlineMath math="\mathrm{dn}" /> の間の関係式になります。次元が有限であることが、このような関係を生む理由です。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="直線束の切断">
                <p>同じ準周期性をもつ整関数は、トーラス上のある直線束の正則な切断とみなせます。Lemma 6.2-1 の次元の評価は、次数 <InlineMath math="m" /> の除数に対するリーマン＝ロッホの定理 <InlineMath math="\ell(D) = m" /> にあたります。2乗の間の恒等式は、2次元の空間に4つの元を置いた結果なのです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>テータ関数は周期を足すと簡単な因子がつく（Theorem 6.2-1）。</li>
                    <li>各テータ関数は、格子を法としてただ1つの零点をもつ（Theorem 6.2-2）。</li>
                    <li>同じ準周期性の空間は有限次元で、2乗の関係式が従う（Lemma 6.2-1、Theorem 6.2-3）。</li>
                    <li>テータ定数は <InlineMath math="\theta_3^4 = \theta_2^4 + \theta_4^4" /> を満たす（Corollary 6.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
