import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalOperators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">自己共役作用素とユニタリ作用素は、どちらも自分の随伴と交換します。この性質だけを取り出したのが正規作用素です。有限次元で正規行列がユニタリ対角化できたように、正規作用素はスペクトル定理が成り立つ最も広い有界作用素の族です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規作用素の定義</h2>
            <p className="leading-relaxed">随伴との可換性を条件にします。</p>

            <ContentBox type="definition" title="Definition 8.3-1 (正規作用素)">
                <p><InlineMath math="T \in B(H)" /> が</p>
                <BlockMath math="T^\ast T = TT^\ast" />
                <p>を満たすとき、<b>正規（normal）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-1 (正規な例とそうでない例)">
                <p>自己共役、歪自己共役、ユニタリな作用素、任意の有界関数による掛け算作用素は正規である。右シフトは <InlineMath math="S_r^\ast S_r = I" />、<InlineMath math="S_rS_r^\ast = I - P_1" />（<InlineMath math="P_1" /> は <InlineMath math="e_1" /> への射影）なので正規でない。</p>
            </ContentBox>
            <p className="leading-relaxed">正規性は、<InlineMath math="T" /> と <InlineMath math="T^\ast" /> がベクトルを同じ長さに写すことと同じです。</p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (正規作用素の特徴づけ)">
                <p><InlineMath math="T \in B(H)" /> が正規であることは、すべての <InlineMath math="x" /> で次が成り立つことと同値である。</p>
                <BlockMath math="\|Tx\| = \|T^\ast x\|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|Tx\|^2 - \|T^\ast x\|^2 = \langle (T^\ast T - TT^\ast)x, x\rangle" /> である。<InlineMath math="C = T^\ast T - TT^\ast" /> は自己共役なので、Theorem 8.2-2 よりすべての <InlineMath math="x" /> で <InlineMath math="\langle Cx,x\rangle = 0" /> であることと <InlineMath math="C = 0" /> は同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この等式から、固有値と固有ベクトルの性質がすぐに得られます。</p>

            <ContentBox type="corollary" title="Corollary 8.3-1 (固有ベクトルの性質)">
                <p><InlineMath math="T" /> を正規作用素とする。<InlineMath math="Tx = \lambda x" /> ならば</p>
                <BlockMath math="T^\ast x = \overline{\lambda}x" />
                <p>である。また、異なる固有値の固有ベクトルは直交する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T - \lambda I" /> も正規なので <InlineMath math="\|(T^\ast - \overline{\lambda})x\| = \|(T - \lambda)x\| = 0" /> である。<InlineMath math="Ty = \mu y" />、<InlineMath math="\mu \ne \lambda" /> ならば</p>
                <BlockMath math="\lambda\langle x,y\rangle = \langle x, T^\ast y\rangle = \mu\langle x,y\rangle" />
                <p>となるので <InlineMath math="\langle x,y\rangle = 0" /> である。ここで <InlineMath math="T^\ast y = \overline{\mu}y" /> を使った。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">正規でない作用素では、固有ベクトルは直交するとは限りません。</p>

            <ContentBox type="example" title="Example 8.3-2 (正規でない行列)">
                <p><InlineMath math="\mathbb{C}^2" /> の行列で <InlineMath math="Te_1 = e_1" />、<InlineMath math="Te_2 = e_1 + 2e_2" /> とする。固有値 <InlineMath math="1, 2" /> の固有ベクトルは <InlineMath math="e_1" /> と <InlineMath math="e_1 + e_2" /> で、直交しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可逆性とノルム</h2>
            <p className="leading-relaxed">正規作用素では、可逆性が下からの評価だけで判定できます。</p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (正規作用素の可逆性)">
                <p>正規作用素 <InlineMath math="T" /> が可逆であることは、定数 <InlineMath math="c > 0" /> があってすべての <InlineMath math="x" /> で <InlineMath math="\|Tx\| \ge c\|x\|" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可逆ならば <InlineMath math="c = 1/\|T^{-1}\|" /> とすればよい。逆に評価があれば、<InlineMath math="T" /> は単射で値域は閉である。<InlineMath math="(\mathrm{Ran}\,T)^\perp = \mathrm{Ker}\,T^\ast = \mathrm{Ker}\,T = \{0\}" />（Theorem 8.1-3、Theorem 8.3-1）なので全射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">右シフトは <InlineMath math="\|S_rx\| = \|x\|" /> を満たすのに可逆でないので、正規性の仮定は外せません。次に、べき乗のノルムを調べます。</p>

            <ContentBox type="theorem" title="Theorem 8.3-2 (べき乗のノルム)">
                <p><InlineMath math="T" /> が正規ならば、すべての自然数 <InlineMath math="n" /> で次が成り立つ。</p>
                <BlockMath math="\|T^n\| = \|T\|^n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 8.3-1 を <InlineMath math="Tx" /> に使うと <InlineMath math="\|T^2x\| = \|T^\ast Tx\|" /> である。よって C*恒等式より <InlineMath math="\|T^2\| = \|T^\ast T\| = \|T\|^2" /> となる。<InlineMath math="T^2" /> も正規なので、くり返して <InlineMath math="\|T^{2^k}\| = \|T\|^{2^k}" /> を得る。<InlineMath math="n \le 2^k" /> のとき</p>
                <BlockMath math="\|T\|^{2^k} = \|T^{2^k}\| \le \|T^n\|\,\|T\|^{2^k - n}" />
                <p>なので <InlineMath math="\|T^n\| \ge \|T\|^n" /> である。逆向きの不等式は常に成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この等式は、正規作用素のスペクトル半径がノルムに一致することを意味します（10.2 節）。正規でない場合との違いを例で見ます。</p>

            <ContentBox type="example" title="Example 8.3-3 (べき零行列)">
                <p><InlineMath math="Te_2 = e_1" />、<InlineMath math="Te_1 = 0" /> は <InlineMath math="\|T\| = 1" /> だが <InlineMath math="T^2 = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実部と虚部への分解</h2>
            <p className="leading-relaxed">複素数が実部と虚部に分かれるように、作用素も2つの自己共役作用素に分かれます。正規性は、その2つが交換することです。</p>

            <ContentBox type="theorem" title="Theorem 8.3-3 (直交座標分解)">
                <p><InlineMath math="T = A + iB" />（<InlineMath math="A, B" /> は自己共役）とする。<InlineMath math="T" /> が正規であることは <InlineMath math="AB = BA" /> と同値である。このとき</p>
                <BlockMath math="\|Tx\|^2 = \|Ax\|^2 + \|Bx\|^2" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T^\ast = A - iB" /> なので <InlineMath math="T^\ast T - TT^\ast = 2i(AB - BA)" /> である。可換ならば <InlineMath math="\|Tx\|^2 = \langle (A - iB)(A + iB)x, x\rangle = \langle (A^2 + B^2)x, x\rangle" /> となり、右辺は <InlineMath math="\|Ax\|^2 + \|Bx\|^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">分解を具体的な作用素で確かめます。</p>

            <ContentBox type="example" title="Example 8.3-4 (掛け算作用素の分解)">
                <p><InlineMath math="M_mf = mf" /> の実部と虚部は、<InlineMath math="\mathrm{Re}\,m" /> と <InlineMath math="\mathrm{Im}\,m" /> による掛け算作用素である。この2つは交換する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="正規性と対角化">
                <p>有限次元では、正規行列はユニタリ行列で対角化できます（2-1 線形代数学II）。無限次元の正規作用素は固有ベクトルをもたないことがありますが、第10章のスペクトル定理により、ある意味で掛け算作用素に「対角化」できます。上の分解定理は、自己共役の場合から正規の場合を導くときの鍵になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規作用素は <InlineMath math="\|Tx\| = \|T^\ast x\|" /> で特徴づけられる（Theorem 8.3-1）。</li>
                    <li>異なる固有値の固有ベクトルは直交し、下からの評価があれば可逆である（Corollary 8.3-1、Proposition 8.3-1）。</li>
                    <li><InlineMath math="\|T^n\| = \|T\|^n" /> であり、<InlineMath math="T" /> は可換な自己共役作用素で <InlineMath math="A+iB" /> と分解できる（Theorem 8.3-2、Theorem 8.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
