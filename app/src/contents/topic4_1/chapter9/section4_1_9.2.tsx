import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompactOperatorProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">コンパクト作用素の全体は、和、有界作用素との合成、極限、随伴について閉じています。本節ではこれらを確かめ、ヒルベルト空間ではコンパクト作用素が有限階作用素の極限に一致することを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数的な性質</h2>
            <p className="leading-relaxed">まず、和と合成を調べます。</p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (イデアル性)">
                <p><InlineMath math="X, Y, Z, W" /> をバナッハ空間とする。</p>
                <p>(1) <InlineMath math="K(X,Y)" /> はベクトル空間である。</p>
                <p>(2) <InlineMath math="A \in B(W,X)" />、<InlineMath math="T \in K(X,Y)" />、<InlineMath math="B \in B(Y,Z)" /> ならば <InlineMath math="BTA \in K(W,Z)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 有界列に対し、まず <InlineMath math="Sx_n" /> が収束する部分列をとり、さらにその中から <InlineMath math="Tx_n" /> が収束する部分列をとれば、<InlineMath math="(S+T)x_n" /> も収束する。定数倍は明らかである。(2) <InlineMath math="(x_n)" /> が有界ならば <InlineMath math="(Ax_n)" /> も有界で、<InlineMath math="TAx_n" /> は収束部分列をもつ。<InlineMath math="B" /> は連続なので <InlineMath math="BTAx_n" /> もその部分列で収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、<InlineMath math="K(X)" /> は <InlineMath math="B(X)" /> の両側イデアルです。ここから、無限次元ではコンパクト作用素は有界な逆をもてないことがわかります。</p>

            <ContentBox type="corollary" title="Corollary 9.2-1 (逆をもたないこと)">
                <p><InlineMath math="\dim X = \infty" /> で <InlineMath math="T \in K(X)" /> ならば、<InlineMath math="T" /> は有界な逆をもたない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T^{-1} \in B(X)" /> ならば <InlineMath math="I = T^{-1}T \in K(X)" /> となり、Example 9.1-2 に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限についての閉性</h2>
            <p className="leading-relaxed">コンパクト性は、ノルム収束の極限で保たれます。</p>

            <ContentBox type="theorem" title="Theorem 9.2-2 (ノルム極限のコンパクト性)">
                <p><InlineMath math="T_n \in K(X,Y)" />、<InlineMath math="\|T_n - T\| \to 0" /> ならば <InlineMath math="T \in K(X,Y)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x_k)" /> を <InlineMath math="\|x_k\| \le 1" /> の列とする。対角線論法により、すべての <InlineMath math="n" /> について <InlineMath math="(T_nx_k)_k" /> が収束するような部分列 <InlineMath math="(x_{k_j})" /> がとれる。このとき</p>
                <BlockMath math="\begin{aligned} \|Tx_{k_i} - Tx_{k_j}\| &\le 2\|T - T_n\| \\ &\quad + \|T_nx_{k_i} - T_nx_{k_j}\| \end{aligned}" />
                <p>である。<InlineMath math="n" /> を大きく固定してから <InlineMath math="i, j" /> を大きくすれば右辺はいくらでも小さくなるので、<InlineMath math="(Tx_{k_j})" /> はコーシー列である。<InlineMath math="Y" /> は完備なので収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">強収束の極限では、コンパクト性は保たれません。</p>

            <ContentBox type="example" title="Example 9.2-1 (強収束では不十分)">
                <p><InlineMath math="\ell^2" /> の打ち切り射影 <InlineMath math="P_n" /> は有限階で <InlineMath math="P_n \to I" /> と強収束するが、<InlineMath math="I" /> はコンパクトでない。</p>
            </ContentBox>
            <p className="leading-relaxed">対角作用素に戻ります。</p>

            <ContentBox type="example" title="Example 9.2-2 (対角作用素の打ち切り)">
                <p><InlineMath math="d_n \to 0" /> の対角作用素 <InlineMath math="D" /> に対し、<InlineMath math="D_N = DP_N" /> は有限階で <InlineMath math="\displaystyle \|D - D_N\| = \sup_{n>N}|d_n| \to 0" /> である。よって <InlineMath math="D" /> はコンパクトである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限階作用素による近似</h2>
            <p className="leading-relaxed">ヒルベルト空間では、逆に、すべてのコンパクト作用素が有限階作用素で近似できます。</p>

            <ContentBox type="theorem" title="Theorem 9.2-3 (有限階近似)">
                <p><InlineMath math="H" /> をヒルベルト空間、<InlineMath math="T \in K(X,H)" /> とする。有限階作用素 <InlineMath math="T_n" /> で <InlineMath math="\|T_n - T\| \to 0" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="\overline{T(B_X)}" /> はコンパクトなので全有界で、<InlineMath math="y_1, \ldots, y_N" /> を中心とする半径 <InlineMath math="\varepsilon" /> の球で覆える。<InlineMath math="P" /> を <InlineMath math="y_1, \ldots, y_N" /> の張る有限次元部分空間への直交射影とする。<InlineMath math="x \in B_X" /> に対し <InlineMath math="\|Tx - y_i\| < \varepsilon" /> となる <InlineMath math="i" /> をとると、<InlineMath math="Py_i = y_i" /> と最近傍性より</p>
                <BlockMath math="\|Tx - PTx\| \le \|Tx - y_i\| < \varepsilon" />
                <p>である。よって <InlineMath math="\|T - PT\| \le \varepsilon" /> となる。<InlineMath math="PT" /> は有限階である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="K(H)" /> は、有限階作用素全体の閉包であることになります。この近似を使うと、随伴もコンパクトであることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 9.2-4 (シャウダーの定理)">
                <p><InlineMath math="T \in B(X,Y)" /> がコンパクトであることは、双対作用素 <InlineMath math="T^\ast \in B(Y^\ast, X^\ast)" /> がコンパクトであることと同値である。ヒルベルト空間の随伴作用素についても同じことが成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> がコンパクトとする。<InlineMath math="g_n \in Y^\ast" />、<InlineMath math="\|g_n\| \le 1" /> をとる。<InlineMath math="L = \overline{T(B_X)}" /> はコンパクト距離空間で、<InlineMath math="g_n|_L" /> は一様有界かつ同程度連続（定数 <InlineMath math="1" /> のリプシッツ）である。アスコリ＝アルツェラの定理より部分列が <InlineMath math="L" /> 上一様収束する。</p>
                <BlockMath math="\|T^\ast g_n - T^\ast g_m\| = \sup_{y \in L}|g_n(y) - g_m(y)|" />
                <p>なので、その部分列の <InlineMath math="T^\ast g_n" /> はコーシー列である。逆に <InlineMath math="T^\ast" /> がコンパクトならば、前半より <InlineMath math="T^{\ast\ast}" /> もコンパクトで、<InlineMath math="J_YT = T^{\ast\ast}J_X" />（Theorem 5.5-1 の関係）と <InlineMath math="J_Y" /> が等長であることから <InlineMath math="T" /> はコンパクトである。ヒルベルト空間の場合は、リースの対応が等長な全単射なので、同じ結論になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">随伴との関係をもう1つ確かめておきます。</p>

            <ContentBox type="example" title="Example 9.2-3 (T*T とコンパクト性)">
                <p>ヒルベルト空間で <InlineMath math="T" /> がコンパクトであることは <InlineMath math="T^\ast T" /> がコンパクトであることと同値である。必要性はイデアル性による。十分性は、<InlineMath math="x_n \rightharpoonup 0" /> に対し <InlineMath math="\|Tx_n\|^2 = \langle T^\ast Tx_n, x_n\rangle \to 0" /> となることと Corollary 9.1-1 による。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="近似問題">
                <p>一般のバナッハ空間でコンパクト作用素が有限階作用素で近似できるかは、長く未解決の問題でした。1973年にエンフロが、近似できないコンパクト作用素をもつ可分な反射的バナッハ空間を構成して、否定的に解決しました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コンパクト作用素は <InlineMath math="B(X)" /> の両側イデアルをなし、無限次元では有界な逆をもたない（Theorem 9.2-1、Corollary 9.2-1）。</li>
                    <li>ノルム極限はコンパクトで、ヒルベルト空間値なら有限階で近似できる（Theorem 9.2-2、Theorem 9.2-3）。</li>
                    <li>双対作用素、随伴作用素もコンパクトになる（Theorem 9.2-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
