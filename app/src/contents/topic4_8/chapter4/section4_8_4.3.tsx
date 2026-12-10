import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalFormTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">中心多様体で系の次元を下げたあとは、残った低次元の系を、できるだけ簡単な形に変数変換して調べます。非線形項のうち、変数変換で消せるものは消し、消せないものだけを残した形が標準形です。本節では、消せない項（共鳴項）の条件を調べ、ポアンカレ＝デュラックの標準形定理を証明し、ホップ分岐の標準形を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共鳴と標準形</h2>
            <p className="leading-relaxed">平衡点を原点にとり、<InlineMath math="\dot x = Ax+F(x)" /> と書きます。ここで <InlineMath math="A" /> は対角化可能とし、複素座標で <InlineMath math="A = \mathrm{diag}(\lambda_1,\ldots,\lambda_n)" /> と書きます（実系は、複素共役な固有値の組を複素座標にとって扱う）。非線形項 <InlineMath math="F" /> は、次数 <InlineMath math="|m| = m_1+\cdots+m_n\ge2" /> の単項式 <InlineMath math="x^me_j = x_1^{m_1}\cdots x_n^{m_n}e_j" /> の和（冪級数）です。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (共鳴項)">
                <p>単項式 <InlineMath math="x^me_j" />（<InlineMath math="|m|\ge2" />）が<b>共鳴項（resonant term）</b>であるとは、次が成り立つことをいう。</p>
                <BlockMath math="\langle m,\lambda\rangle = \lambda_j, \qquad \langle m,\lambda\rangle = m_1\lambda_1+\cdots+m_n\lambda_n" />
                <p>共鳴項でない単項式を<b>非共鳴項</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (共鳴項の例)">
                <p><InlineMath math="n = 2" />、<InlineMath math="(\lambda_1,\lambda_2) = (1,2)" /> のとき、<InlineMath math="x_1^2e_2" /> は <InlineMath math="2\cdot1+0\cdot2 = 2 = \lambda_2" /> を満たすので共鳴項である。一方 <InlineMath math="x_2^2e_1" /> は <InlineMath math="4\ne1" /> で非共鳴項である。</p>
                <p><InlineMath math="(\lambda_1,\lambda_2) = (i\omega,-i\omega)" /> のときは、<InlineMath math="x_1^{k+1}x_2^ke_1" /> は <InlineMath math="(k+1)i\omega-ki\omega = i\omega = \lambda_1" /> で共鳴項であり、<InlineMath math="x_1^kx_2^{k+1}e_2" /> も同様に共鳴項である。次数2の項 <InlineMath math="x_1^2e_1" /> は <InlineMath math="2i\omega\ne i\omega" /> で非共鳴項である。</p>
            </ContentBox>
            <p className="leading-relaxed">非共鳴項が、恒等写像に近い多項式の変数変換で消せることが、次の定理の内容です。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (ポアンカレ＝デュラックの標準形定理)">
                <p><InlineMath math="A = \mathrm{diag}(\lambda_1,\ldots,\lambda_n)" />、<InlineMath math="F(0) = 0,\ DF(0) = 0" /> とし、<InlineMath math="F" /> は十分滑らかとする。任意の <InlineMath math="N\ge2" /> に対し、<InlineMath math="x = y+\Phi(y)" />（<InlineMath math="\Phi" /> は次数 <InlineMath math="2" /> から <InlineMath math="N" /> までの多項式）という変数変換で、系を次の形にできる。</p>
                <BlockMath math="\dot y = Ay+R(y)+O(|y|^{N+1})" />
                <p>ここで <InlineMath math="R" /> は、次数 <InlineMath math="2" /> から <InlineMath math="N" /> までの共鳴項のみからなる多項式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次数 <InlineMath math="d = 2,3,\ldots,N" /> の順に、次数 <InlineMath math="d" /> の非共鳴項を消す。いま次数 <InlineMath math="d" /> より低い項は標準形になっているとし、次数 <InlineMath math="d" /> の項を <InlineMath math="F_d" /> とする。<InlineMath math="x = y+P(y)" />（<InlineMath math="P" /> は次数 <InlineMath math="d" /> の斉次多項式）とおくと、<InlineMath math="(I+DP)\dot y = Ay+AP+F(y+P)" /> で、<InlineMath math="(I+DP)^{-1} = I-DP+\cdots" /> より、次数 <InlineMath math="d" /> までの項は次のとおりである。</p>
                <BlockMath math="\dot y = Ay+F_d(y)-\bigl(DP(y)Ay-AP(y)\bigr)+G(y)" />
                <p>ここで <InlineMath math="G" /> は次数が <InlineMath math="d" /> を超える項である。単項式 <InlineMath math="P = c\,y^me_j" /> に対し、<InlineMath math="DP\,Ay-AP = (\langle m,\lambda\rangle-\lambda_j)\,c\,y^me_j" /> である。したがって、<InlineMath math="F_d" /> の非共鳴項 <InlineMath math="a\,y^me_j" />（<InlineMath math="\langle m,\lambda\rangle\ne\lambda_j" />）に対し、<InlineMath math="c = a/(\langle m,\lambda\rangle-\lambda_j)" /> と選べば、その項は消える。共鳴項は、係数にかかる因子が <InlineMath math="0" /> なので消えない。次数 <InlineMath math="d" /> より低い項は変化しない。<InlineMath math="d" /> を <InlineMath math="N" /> まで順に進めれば、定理の形になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">1次元の複素系で、変数変換により2次の項が消える様子を確かめます。</p>

            <ContentBox type="example" title="Example 4.3-2 (2次の項の消去)">
                <p><InlineMath math="\dot z = iz+z^2" /> では、<InlineMath math="m = 2" />、<InlineMath math="\lambda = i" /> で、<InlineMath math="2i-i = i\ne0" /> なので <InlineMath math="z^2" /> は非共鳴項である。<InlineMath math="z = w+\alpha w^2" /> とおくと、<InlineMath math="\dot w(1+2\alpha w) = iw+(i\alpha+1)w^2+O(w^3)" /> で、次を得る。</p>
                <BlockMath math="\dot w = iw+(1-i\alpha)w^2+O(w^3)" />
                <p><InlineMath math="\alpha = -i" /> と選べば <InlineMath math="1-i\alpha = 0" /> で、2次の項が消え、<InlineMath math="\dot w = iw+O(w^3)" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホップ型の標準形</h2>
            <p className="leading-relaxed">平面上で、線形化が純虚数の固有値 <InlineMath math="\pm i\omega" /> をもつ場合の標準形は、ホップ分岐（第5章）の解析で、中心的な役割を果たします。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (純虚数の固有値の標準形)">
                <p>実平面上の系で、線形化の固有値が <InlineMath math="\pm i\omega" />（<InlineMath math="\omega>0" />）のとき、複素座標 <InlineMath math="z" /> により、変数変換で、系を次の形にできる。</p>
                <BlockMath math="\dot z = i\omega z+c_1z|z|^2+c_2z|z|^4+O(|z|^6)" />
                <p>ここで <InlineMath math="c_1,c_2" /> は複素数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>複素座標 <InlineMath math="z,\bar z" /> では、固有値は <InlineMath math="\lambda_1 = i\omega,\ \lambda_2 = -i\omega" /> である。<InlineMath math="z^a\bar z^be_1" /> が共鳴項であるための条件は <InlineMath math="(a-b)i\omega = i\omega" />、すなわち <InlineMath math="a = b+1" /> である。このとき次数は <InlineMath math="a+b = 2b+1" /> で奇数であり、偶数次の共鳴項は存在しない。したがって、Theorem 4.3-1 により、次数 <InlineMath math="2,4" /> の項は消去でき、次数 <InlineMath math="3,5" /> の共鳴項 <InlineMath math="z^2\bar z" />、<InlineMath math="z^3\bar z^2" /> が残る（<InlineMath math="N = 5" />）。<InlineMath math="z^2\bar z = z|z|^2" /> と <InlineMath math="z^3\bar z^2 = z|z|^4" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この標準形は、極座標に直すと、動径と角度の方程式に分離します。</p>

            <ContentBox type="example" title="Example 4.3-3 (極座標での標準形)">
                <p><InlineMath math="z = re^{i\theta}" />、<InlineMath math="c_1 = \alpha+i\beta" /> とおくと、<InlineMath math="\dot z = (\dot r+ir\dot\theta)e^{i\theta}" /> より、Proposition 4.3-1 の標準形は、次の形になる。</p>
                <BlockMath math="\begin{aligned} \dot r &= \alpha r^3+O(r^5), \\ \dot\theta &= \omega+\beta r^2+O(r^4) \end{aligned}" />
                <p><InlineMath math="r" /> の方程式は <InlineMath math="\theta" /> に依存せず、独立に解ける。<InlineMath math="\alpha<0" /> なら原点は漸近安定（安定な渦状点）、<InlineMath math="\alpha>0" /> なら不安定である。この <InlineMath math="\alpha" /> は、リャプノフ係数（第1リャプノフ量）とよばれ、第5章で決定的な役割を果たす。</p>
            </ContentBox>
            <p className="leading-relaxed">標準形の限界について、触れておきます。</p>

            <ContentBox type="remark" title="標準形の収束性と使い方">
                <p>標準形の変換は、有限の次数までの形式的な変換です。変換を無限次数まで続けた級数は、一般には収束しません。これは、<InlineMath math="\langle m,\lambda\rangle-\lambda_j" /> が、<InlineMath math="0" /> に近い値（小さな分母）をとり得るためです。ただし、標準形定理は、有限次数 <InlineMath math="N" /> について成り立ち、分岐の解析には、この有限次数の標準形で十分です。また、固有値 <InlineMath math="0" /> の1次元の場合は、すべての <InlineMath math="x^k" /> が共鳴項になるので、<InlineMath math="\dot x = ax^2+bx^3+\cdots" /> の形は、一般には単純にはなりません（<InlineMath math="a\ne0" /> のときは <InlineMath math="\dot x = x^2+bx^3" /> の形まで簡単にできることが知られています）。次章では、標準形を、パラメータを含む系に拡張して、分岐を分類します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>共鳴項は、<InlineMath math="\langle m,\lambda\rangle = \lambda_j" /> を満たす単項式で、変数変換では消せない（Definition 4.3-1）。</li>
                    <li>非共鳴項は、多項式の変数変換で、任意の有限次数まで順に消去できる（Theorem 4.3-1）。</li>
                    <li>純虚数の固有値 <InlineMath math="\pm i\omega" /> の標準形は <InlineMath math="\dot z = i\omega z+c_1z|z|^2+\cdots" /> で、極座標で動径方程式が分離する（Proposition 4.3-1、Example 4.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
