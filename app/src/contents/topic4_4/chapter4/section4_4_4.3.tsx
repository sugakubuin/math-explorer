import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function RodriguesAndDifferentialEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">古典直交多項式は、2階の線形微分方程式の解であり、重み関数を何回も微分する公式でも表せます。この2つの性質は、重み関数が簡単な1階の方程式を満たすことから、統一的に導けます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">前節の多項式は、それぞれ別の母関数で定めました。しかし、満たす性質はよく似ています。その共通の原因が、重み関数の対数微分が簡単な有理式になることです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">古典的な重み</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (古典的な重み)">
                <p>重み関数 <InlineMath math="w" /> が、高々2次の多項式 <InlineMath math="\sigma" /> と1次の多項式 <InlineMath math="\tau" /> により次の<b>ピアソンの方程式</b>を満たすとする。</p>
                <BlockMath math="(\sigma w)' = \tau\,w" />
                <p>さらに区間の両端で、すべての <InlineMath math="k \ge 0" /> について <InlineMath math="x^k\sigma w \to 0" /> であるとき、<InlineMath math="w" /> を<b>古典的な重み</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (3つの型)">
                <p>次の組は条件を満たす。ルジャンドル型は <InlineMath math="w = 1" />、<InlineMath math="\sigma = 1-x^2" />、<InlineMath math="\tau = -2x" /> である。エルミート型は <InlineMath math="w = e^{-x^2}" />、<InlineMath math="\sigma = 1" />、<InlineMath math="\tau = -2x" /> である。ラゲール型は <InlineMath math="w = x^{\alpha}e^{-x}" />、<InlineMath math="\sigma = x" />、<InlineMath math="\tau = \alpha+1-x" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>3 つの古典的な重み。</>}>
                <Fig4_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">条件では、区間の端で <InlineMath math="x^k\sigma w" /> が <InlineMath math="0" /> に近づくことも要求します。これにより、部分積分をしたときに境界の項が消え、作用素の対称性が保たれます。重みそのものの形だけでなく、区間の両端での振る舞いまで含めて条件になっていることに注意してください。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">微分方程式</h2>

            <ContentBox type="theorem" title="Theorem 4.3-1 (直交多項式の微分方程式)">
                <p>古典的な重みに関する <InlineMath math="n" /> 次直交多項式 <InlineMath math="p_n" /> は、次の方程式を満たす。</p>
                <BlockMath math="\sigma\,p_n'' + \tau\,p_n' + \lambda_n\,p_n = 0" />
                <p>固有値は次の通りである。</p>
                <BlockMath math="\lambda_n = -n\tau' - \frac{n(n-1)}{2}\,\sigma''" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{L}y = \sigma y'' + \tau y'" /> とおくと、ピアソンの方程式より <InlineMath math="\mathcal{L}y = (\sigma wy')'/w" /> である。部分積分し、境界の項が消えることを使うと、多項式 <InlineMath math="f" />、<InlineMath math="g" /> について</p>
                <BlockMath math="\langle\mathcal{L}f, g\rangle = -\int_I\sigma w\,f'g'\,dx = \langle f, \mathcal{L}g\rangle" />
                <p>となる。<InlineMath math="\mathcal{L}" /> は多項式の次数を上げない。よって <InlineMath math="m < n" /> なら <InlineMath math="\langle\mathcal{L}p_n, p_m\rangle = \langle p_n, \mathcal{L}p_m\rangle = 0" /> である。したがって <InlineMath math="\mathcal{L}p_n" /> は <InlineMath math="p_n" /> の定数倍で、最高次の係数を比べて定数 <InlineMath math="-\lambda_n" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">3つの型に当てはめると、次の方程式が得られます。</p>

            <ContentBox type="example" title="Example 4.3-2 (具体的な方程式)">
                <p><InlineMath math="P_n" /> は <InlineMath math="(1-x^2)y'' - 2xy' + n(n+1)y = 0" />、<InlineMath math="H_n" /> は <InlineMath math="y'' - 2xy' + 2ny = 0" />、<InlineMath math="L_n^{\alpha}" /> は <InlineMath math="xy'' + (\alpha+1-x)y' + ny = 0" /> を満たす。同様に <InlineMath math="T_n" /> は <InlineMath math="(1-x^2)y'' - xy' + n^2y = 0" /> を満たす。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">微分方程式の固有値は次数 <InlineMath math="n" /> だけで決まります。直交多項式は、ある対称な微分作用素の固有関数になっているのです。固有値が異なる固有関数は直交するという、線形代数と同じ構造が現れています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ロドリゲスの公式</h2>

            <ContentBox type="theorem" title="Theorem 4.3-2 (ロドリゲス型の公式)">
                <p><InlineMath math="w" /> を古典的な重みとする。次の関数は高々 <InlineMath math="n" /> 次の多項式で、<InlineMath math="n" /> 次未満のすべての多項式と直交する。</p>
                <BlockMath math="q_n = \frac{1}{w}\,\frac{d^n}{dx^n}\bigl(w\,\sigma^n\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \le k \le n" /> で <InlineMath math="(w\sigma^n)^{(k)} = w\sigma^{n-k}r_k" />（<InlineMath math="r_k" /> は高々 <InlineMath math="k" /> 次の多項式）となることを帰納法で示す。<InlineMath math="w' = (\tau-\sigma')w/\sigma" /> を使うと</p>
                <BlockMath math="r_{k+1} = \bigl(\tau + (n-k-1)\sigma'\bigr)r_k + \sigma\,r_k'" />
                <p>となり、次数は高々 <InlineMath math="k+1" /> である。よって <InlineMath math="q_n = r_n" /> は多項式である。<InlineMath math="m < n" /> のとき、<InlineMath math="\int x^m(w\sigma^n)^{(n)}dx" /> を <InlineMath math="m+1" /> 回部分積分する。境界の項は <InlineMath math="\sigma w" /> と多項式の積なので消え、<InlineMath math="x^m" /> の <InlineMath math="m+1" /> 階導関数は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定数倍を定めれば、おなじみの公式になります。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (ロドリゲスの公式)">
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} P_n(x) &= \frac{1}{2^nn!}\,\frac{d^n}{dx^n}(x^2-1)^n \\ H_n(x) &= (-1)^n\,e^{x^2}\,\frac{d^n}{dx^n}e^{-x^2} \\ L_n^{\alpha}(x) &= \frac{x^{-\alpha}e^x}{n!}\, \frac{d^n}{dx^n}\bigl(x^{n+\alpha}e^{-x}\bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.3-2 と直交多項式の一意性（Theorem 4.1-1）より、両辺は定数倍を除いて一致する。第1式は <InlineMath math="x = 1" /> の値を比べる。右辺は <InlineMath math="1" /> で、母関数から <InlineMath math="P_n(1) = 1" /> である。第2、第3式は最高次の係数 <InlineMath math="2^n" />、<InlineMath math="(-1)^n/n!" /> が一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">低い次数で、公式を確かめます。</p>

            <ContentBox type="example" title="Example 4.3-3 (2次の場合)">
                <p><InlineMath math="(x^2-1)^2" /> を2回微分すると <InlineMath math="12x^2-4" /> である。<InlineMath math="2^2\cdot2! = 8" /> で割ると <InlineMath math="P_2 = (3x^2-1)/2" /> を得る。</p>
            </ContentBox>
            <p className="leading-relaxed">微分方程式を使うと、超幾何型の関数との関係もわかります。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (ラゲール多項式とクンマー関数)">
                <p>ラゲール多項式は、合流型超幾何関数で次のように表せる。</p>
                <BlockMath math="L_n^{\alpha}(x) = \frac{(\alpha+1)_n}{n!}\,M(-n;\alpha+1;x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L_n^{\alpha}" /> の微分方程式は、<InlineMath math="a = -n" />、<InlineMath math="c = \alpha+1" /> のクンマーの方程式である。この方程式の多項式解は、係数の漸化式から定数倍を除いて一意である。<InlineMath math="x = 0" /> の値は、母関数より <InlineMath math="L_n^{\alpha}(0) = (\alpha+1)_n/n!" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ロドリゲスの公式は、重みと <InlineMath math="\sigma" /> のべきの積を何回も微分する形なので、部分積分と非常に相性が良い表示です。直交性やノルムの計算では、この形を使うと見通しがよくなります。</p>
            <p className="leading-relaxed">定数倍の決め方は、慣習によるものです。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ボホナーの定理">
                <p><InlineMath math="\sigma y'' + \tau y' + \lambda y = 0" /> の形の方程式が、すべての次数の多項式解をもつ直交系を与える場合は、変数の一次変換を除いて分類できます。正の重みをもつものは、ヤコビ、ラゲール、エルミートの3系統に限られます。ルジャンドルとチェビシェフはヤコビ多項式の特別な場合です。</p>
            </ContentBox>
            <p className="leading-relaxed">直交性、微分方程式、微分による表示という3つの性質がそろうことが、古典直交多項式の特徴です。次節では、零点の性質と数値積分への応用を扱います。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>古典的な重みは、ピアソンの方程式で特徴づけられる（Definition 4.3-1）。</li>
                    <li>直交多項式は、固有値問題の解になる（Theorem 4.3-1）。</li>
                    <li>重みの高階導関数から、ロドリゲスの公式が得られる（Theorem 4.3-2、Corollary 4.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
