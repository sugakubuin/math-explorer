import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RicciCurvature() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">曲率テンソルを縮約すると、より小さい対象であるリッチテンソルと、スカラー曲率が得られます。リッチテンソルは、体積の変化に関わる曲率で、アインシュタイン方程式にも現れます。本節では、これらを定義し、ビアンキ恒等式の縮約と、それから従うシュアーの補題を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リッチテンソル</h2>
            <p className="leading-relaxed">曲率テンソル <InlineMath math="R(X,Y)Z" /> を、<InlineMath math="X" /> について線形写像とみてトレースをとります。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (リッチテンソル)">
                <p><InlineMath math="Y,Z" /> に対し、線形写像 <InlineMath math="X \mapsto R(X,Y)Z" /> のトレースを <InlineMath math="\mathrm{Ric}(Y,Z)" /> と書き、<b>リッチテンソル（Ricci tensor）</b>という。正規直交基底 <InlineMath math="e_1,\ldots,e_n" /> を使うと、次のように書ける。</p>
                <BlockMath math="\mathrm{Ric}(Y,Z) = \sum_{i=1}^n g\bigl(R(e_i,Y)Z,e_i\bigr)" />
                <p>座標では <InlineMath math="\displaystyle R_{jk} = \sum_iR^i{}_{kij}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (定曲率空間)">
                <p>断面曲率が <InlineMath math="\kappa" /> の空間では、Proposition 4.2-2 より <InlineMath math="R(e_i,Y)Z = \kappa\bigl(g(Y,Z)e_i - g(e_i,Z)Y\bigr)" /> なので、<InlineMath math="g(R(e_i,Y)Z,e_i) = \kappa\bigl(g(Y,Z) - g(e_i,Z)g(Y,e_i)\bigr)" /> である。<InlineMath math="i" /> について足して、次を得る。</p>
                <BlockMath math="\mathrm{Ric} = (n-1)\,\kappa\,g" />
                <p>よって <InlineMath math="S^n" /> では <InlineMath math="(n-1)g" />、<InlineMath math="\mathbb{H}^n" /> では <InlineMath math="-(n-1)g" />、<InlineMath math="\mathbb{R}^n" /> では <InlineMath math="0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">リッチテンソルは、対称なテンソルです。また、1つの方向 <InlineMath math="X" /> を含むすべての平面の断面曲率を足したものになっています。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (リッチテンソルの性質)">
                <p>(1) <InlineMath math="\mathrm{Ric}(Y,Z) = \mathrm{Ric}(Z,Y)" /> である。</p>
                <p>(2) 単位ベクトル <InlineMath math="e_1" /> と、それを含む正規直交基底 <InlineMath math="e_1,\ldots,e_n" /> に対し、次が成り立つ。</p>
                <BlockMath math="\mathrm{Ric}(e_1,e_1) = \sum_{i=2}^nK(e_1,e_i)" />
                <p>ここで、<InlineMath math="K(e_1,e_i)" /> は <InlineMath math="e_1,e_i" /> が張る平面の断面曲率である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 4.1-2 の (4)、(1)、(2) より <InlineMath math="R(e_i,Y,Z,e_i) = R(Z,e_i,e_i,Y) = R(e_i,Z,Y,e_i)" /> なので、<InlineMath math="\mathrm{Ric}" /> は対称である。</p>
                <p>(2) <InlineMath math="\displaystyle \mathrm{Ric}(e_1,e_1) = \sum_iR(e_i,e_1,e_1,e_i)" /> で、<InlineMath math="i = 1" /> の項は <InlineMath math="0" />、<InlineMath math="i \ge 2" /> の項は、<InlineMath math="e_i,e_1" /> が正規直交なので <InlineMath math="K(e_1,e_i)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スカラー曲率</h2>
            <p className="leading-relaxed">リッチテンソルを、さらに計量に関して縮約して、点ごとの1つの関数にします。</p>

            <ContentBox type="definition" title="Definition 4.3-2 (スカラー曲率)">
                <p>リッチテンソルの計量に関するトレースを<b>スカラー曲率（scalar curvature）</b>といい、<InlineMath math="S" />、<InlineMath math="\mathrm{Scal}" /> などと書く。</p>
                <BlockMath math="S = \sum_{i=1}^n\mathrm{Ric}(e_i,e_i) = \sum_{i \ne j}K(e_i,e_j)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (スカラー曲率の例)">
                <p>断面曲率が <InlineMath math="\kappa" /> の空間では、Example 4.3-1 より <InlineMath math="S = n(n-1)\kappa" /> である。特に、2次元では <InlineMath math="S = 2K" /> で、単位球面 <InlineMath math="S^2" /> では <InlineMath math="S = 2" />、<InlineMath math="S^n" /> では <InlineMath math="n(n-1)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">2次元では、リッチテンソルは <InlineMath math="\mathrm{Ric} = Kg" /> で、すべての曲率の情報が、スカラー曲率に含まれます。3次元では、リッチテンソルが、曲率テンソルを完全に決めます。4次元以上では、リッチテンソルより多くの情報があります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮約ビアンキ恒等式とアインシュタイン多様体</h2>
            <p className="leading-relaxed">第2ビアンキ恒等式（Theorem 4.1-1）を縮約すると、リッチテンソルの発散と、スカラー曲率の微分の関係が得られます。共変微分が縮約と可換であること（§2.4）を使います。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (縮約ビアンキ恒等式)">
                <p>リッチテンソルの発散 <InlineMath math="\displaystyle (\mathrm{div}\,\mathrm{Ric})(Y) = \sum_i(\nabla_{e_i}\mathrm{Ric})(e_i,Y)" /> について、次が成り立つ。</p>
                <BlockMath math="\mathrm{div}\,\mathrm{Ric} = \tfrac12\,dS" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="p" /> で正規直交基底 <InlineMath math="e_i" /> をとる。第2ビアンキ恒等式に、<InlineMath math="e_a,e_i,e_j" /> と、最後の2つの引数 <InlineMath math="e_k,e_i" /> を代入して、<InlineMath math="i" /> と <InlineMath math="j = k" /> について足す。</p>
                <BlockMath math="\begin{aligned} &\sum_{i,j}\Bigl[(\nabla_aR)(e_i,e_j,e_j,e_i) \\ &\quad + (\nabla_iR)(e_j,e_a,e_j,e_i) \\ &\quad + (\nabla_jR)(e_a,e_i,e_j,e_i)\Bigr] = 0 \end{aligned}" />
                <p>第1項は <InlineMath math="e_a\,S" /> である。第2項は、<InlineMath math="\displaystyle \sum_jR(e_j,e_a,e_j,e_i) = -\mathrm{Ric}(e_a,e_i)" /> より <InlineMath math="\displaystyle -\sum_i(\nabla_i\mathrm{Ric})(e_a,e_i) = -(\mathrm{div}\,\mathrm{Ric})(e_a)" /> である。第3項は <InlineMath math="\displaystyle \sum_iR(e_a,e_i,e_j,e_i) = -\mathrm{Ric}(e_a,e_j)" /> より、やはり <InlineMath math="-(\mathrm{div}\,\mathrm{Ric})(e_a)" /> である（<InlineMath math="\mathrm{Ric}" /> の対称性を使う）。したがって <InlineMath math="e_aS - 2(\mathrm{div}\,\mathrm{Ric})(e_a) = 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この恒等式から、リッチテンソルが計量の関数倍であれば、その関数は定数であることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (シュアーの補題)">
                <p><InlineMath math="n \ge 3" /> の連結なリーマン多様体で、関数 <InlineMath math="f" /> により <InlineMath math="\mathrm{Ric} = f\,g" /> ならば、<InlineMath math="f" /> は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S = nf" /> なので、Theorem 4.3-1 の右辺は <InlineMath math="\tfrac n2\,df" /> である。左辺は <InlineMath math="\mathrm{div}(fg) = df" /> である（<InlineMath math="\nabla g = 0" />）。よって <InlineMath math="\frac{n-2}{2}\,df = 0" /> で、<InlineMath math="n \ge 3" /> より <InlineMath math="df = 0" /> である。連結なので <InlineMath math="f" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、断面曲率が点ごとに一定ならば定曲率を述べます。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (断面曲率が点ごとに一定ならば定曲率)">
                <p><InlineMath math="n \ge 3" /> の連結なリーマン多様体で、各点 <InlineMath math="p" /> で断面曲率が平面によらず、値 <InlineMath math="\kappa(p)" /> であるならば、<InlineMath math="\kappa" /> は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 4.3-1 より <InlineMath math="\mathrm{Ric} = (n-1)\kappa\,g" /> で、Theorem 4.3-2 より <InlineMath math="(n-1)\kappa" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">リッチテンソルが計量に比例する空間は、重要なクラスをなします。</p>

            <ContentBox type="definition" title="Definition 4.3-3 (アインシュタイン多様体)">
                <p>定数 <InlineMath math="\lambda" /> により、次が成り立つリーマン多様体を<b>アインシュタイン多様体（Einstein manifold）</b>という。</p>
                <BlockMath math="\mathrm{Ric} = \lambda\,g" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-3 (アインシュタイン多様体の例)">
                <p>定曲率空間は、<InlineMath math="\lambda = (n-1)\kappa" /> のアインシュタイン多様体である。積 <InlineMath math="S^2\times S^2" /> は、各因子の曲率が積の曲率テンソルに別々に現れる（積の接続は成分ごとの接続で、<InlineMath math="R" /> も各因子の <InlineMath math="R" /> の和となる）ので、<InlineMath math="\mathrm{Ric} = g_1 + g_2 = g" /> で、<InlineMath math="\lambda = 1" /> のアインシュタイン多様体であるが、定曲率ではない（<InlineMath math="e_1,e_2" /> を第1因子、<InlineMath math="e_3,e_4" /> を第2因子の正規直交基底とすると、平面 <InlineMath math="\mathrm{span}(e_1,e_3)" /> の断面曲率は <InlineMath math="0" />、<InlineMath math="\mathrm{span}(e_1,e_2)" /> は <InlineMath math="1" />）。一方、<InlineMath math="S^2\times\mathbb{R}" /> は、<InlineMath math="\mathrm{Ric} = g_{S^2} + 0" /> で、アインシュタインではない。</p>
            </ContentBox>
            <p className="leading-relaxed">物理学との関係と、今後の使い方について補足します。</p>

            <ContentBox type="remark" title="アインシュタイン方程式との関係">
                <p>一般相対性理論の真空のアインシュタイン方程式は、宇宙項 <InlineMath math="\Lambda" /> を含めて <InlineMath math="\mathrm{Ric} - \tfrac12Sg + \Lambda g = 0" /> と書かれます。左辺の最初の2項の組 <InlineMath math="\mathrm{Ric} - \tfrac12Sg" /> は、Theorem 4.3-1 から、発散が <InlineMath math="0" /> になる対称テンソルで、エネルギー運動量テンソルの保存則と整合します。4次元では、両辺のトレースから <InlineMath math="S = 4\Lambda" /> なので、この方程式は <InlineMath math="\mathrm{Ric} = \Lambda g" /> と同値で、アインシュタイン多様体の条件と一致します（ただし物理では、計量は不定符号です）。また、リッチ曲率の下限は、第5章のボンネ＝マイヤーの定理や、ビショップ＝グロモフの体積比較で、中心的な役割をします。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リッチテンソルは曲率のトレースで、対称である。<InlineMath math="\mathrm{Ric}(e_1,e_1)" /> は <InlineMath math="e_1" /> を含む平面の断面曲率の和である（Definition 4.3-1、Proposition 4.3-1）。</li>
                    <li>スカラー曲率は、リッチテンソルのトレースである（Definition 4.3-2）。</li>
                    <li>縮約ビアンキ恒等式 <InlineMath math="\mathrm{div}\,\mathrm{Ric} = \tfrac12dS" /> が成り立つ（Theorem 4.3-1）。</li>
                    <li><InlineMath math="n \ge 3" /> では、<InlineMath math="\mathrm{Ric} = fg" /> ならば <InlineMath math="f" /> は定数である（Theorem 4.3-2、Corollary 4.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
