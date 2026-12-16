import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ZeroProblemsAndOptimization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">最小化、鞍点、変分不等式は、どれも <InlineMath math="0 \in Tx" /> の形に書けます。1つの形にまとめておけば、1つのアルゴリズムがすべてに使えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">問題の種類ごとに別々のアルゴリズムを作ると、収束の証明も別々に必要になります。共通の形に書き直せれば、一度の証明ですべての場合が片付きます。これが抽象化の利点です。</p>
            <p className="leading-relaxed">たとえば最小化問題では、零点は最適性条件を満たす点です。鞍点の問題では、各変数の条件を並べた対応の零点になります。変分不等式では、法線錐と写像の和の零点です。どれも、解を求めるという作業が、1つの対応の値に <InlineMath math="0" /> が含まれる点を探す作業に置き換わります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">零点問題</h2>

            <ContentBox type="definition" title="Definition 7.4-1 (零点)">
                <p><InlineMath math="0 \in Tx" /> を満たす <InlineMath math="x" /> を <InlineMath math="T" /> の<b>零点（zero）</b>といい、その全体を <InlineMath math="\mathrm{zer}\,T" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (最小化と変分不等式)">
                <p><InlineMath math="f \in \Gamma_0" /> の最小点の全体は <InlineMath math="\mathrm{zer}\,\partial f" /> である。閉凸集合 <InlineMath math="C" /> と写像 <InlineMath math="F" /> に対し、<InlineMath math="\mathrm{zer}(F + N_C)" /> は、変分不等式 <InlineMath math="\langle F(x), z - x\rangle \ge 0" />（<InlineMath math="z \in C" />）の解の全体である。</p>
            </ContentBox>
            <p className="leading-relaxed">零点の集合は、よい形をしています。</p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (零点集合の形)">
                <p><InlineMath math="T" /> が極大単調ならば、<InlineMath math="\mathrm{zer}\,T" /> は閉凸集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>極大性より、<InlineMath math="0 \in Tx" /> は、すべての <InlineMath math="(y,v) \in \mathrm{gra}\,T" /> で <InlineMath math="\langle v, y - x\rangle \ge 0" /> となることと同値である。各条件は <InlineMath math="x" /> の閉半空間（または全空間）を定める。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">零点の集合が閉凸であることは、解が複数ある場合でも、その全体が扱いやすい形であることを意味します。2つの解があれば、それらを結ぶ線分上の点もすべて解になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">和の極大性と分割</h2>
            <p className="leading-relaxed">問題の多くは、「扱いやすい非滑らかな部分」と「滑らかな部分」の和になります。</p>

            <p className="leading-relaxed">扱いやすい部分と滑らかな部分への分け方は1通りではありません。分け方によって、各反復の計算の手間や、収束の速さが変わります。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (リプシッツ写像との和)">
                <p><InlineMath math="A" /> を極大単調、<InlineMath math="B : \mathbb{R}^n \to \mathbb{R}^n" /> を単調でリプシッツ連続とする。このとき <InlineMath math="A + B" /> は極大単調である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B" /> のリプシッツ定数を <InlineMath math="L" /> とし、<InlineMath math="\gamma L < 1" /> となる <InlineMath math="\gamma > 0" /> をとる。<InlineMath math="x + \gamma(Ax + Bx) \ni w" /> は</p>
                <BlockMath math="x = J_{\gamma A}(w - \gamma Bx)" />
                <p>と同値である。Corollary 7.3-1 より <InlineMath math="J_{\gamma A}" /> は非拡大なので、右辺は定数 <InlineMath math="\gamma L" /> の縮小写像で、不動点がある（2-5 位相空間論 の Theorem 10.4-1）。よって <InlineMath math="\mathrm{ran}(I + \gamma(A+B)) = \mathbb{R}^n" /> で、Theorem 7.3-1 より <InlineMath math="\gamma(A+B)" />、したがって <InlineMath math="A+B" /> は極大単調である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">制約つき最適化に適用してみます。</p>

            <ContentBox type="example" title="Example 7.4-2 (鞍点作用素)">
                <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" /> とし、<InlineMath math="Bx = c" /> のもとでの <InlineMath math="f" /> の最小化を考える。</p>
                <BlockMath math="T(x,\nu) = (\partial f(x) + B^\top\nu,\ c - Bx)" />
                <p>は、<InlineMath math="\partial f \times 0" /> と、歪対称（わいたいしょう）な行列をもつアフィン写像の和なので、Theorem 7.4-1 より極大単調である。<InlineMath math="T" /> の零点は、停留性 <InlineMath math="0 \in \partial f(x) + B^\top\nu" /> と実行可能性 <InlineMath math="Bx = c" />、すなわちKKT条件の解である。</p>
            </ContentBox>
            <p className="leading-relaxed">零点問題は、不動点問題に書き換えられます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-2 (不動点による表現)">
                <p><InlineMath math="A" /> を極大単調、<InlineMath math="B" /> を1価写像、<InlineMath math="\gamma > 0" /> とする。<InlineMath math="0 \in Ax + Bx" /> は、次の式と同値である。</p>
                <BlockMath math="x = J_{\gamma A}(x - \gamma Bx)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右の式は <InlineMath math="x - \gamma Bx \in x + \gamma Ax" />、すなわち <InlineMath math="-Bx \in Ax" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この不動点の式を反復するのが、Chapter 8 の前向き後向き分割です。<InlineMath math="B = 0" /> なら近接点法、<InlineMath math="A = N_C" />、<InlineMath math="B = \nabla f" /> なら射影勾配法になります。</p>

            <ContentBox type="remark" title="関数解析への展望">
                <p>ここで述べた理論は、ヒルベルト空間でそのまま成り立つものが多くあります。関数解析で学ぶ弱収束を使うと、無限次元の最適化や偏微分方程式に適用できます。有限次元で使ったコンパクト性は、弱コンパクト性に置き換わります。</p>
            </ContentBox>
            <p className="leading-relaxed">和の形の問題は、片方にはレゾルベントを、もう片方には値の計算を使うという役割分担で解けます。次章では、この分担に基づくアルゴリズムを具体的に調べます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最小化や変分不等式は、零点問題 <InlineMath math="0 \in Tx" /> にまとめられる（Definition 7.4-1）。</li>
                    <li>極大単調作用素の零点集合は閉凸である（Proposition 7.4-1）。</li>
                    <li>極大単調作用素と単調リプシッツ写像の和は極大単調である（Theorem 7.4-1）。</li>
                    <li>零点は、レゾルベントを使った不動点として表せる（Proposition 7.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
