import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig12_3_3 } from '../figures/Figures';

export default function LumerPhillipsTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ヒレ＝吉田の定理は、すべての <InlineMath math="\lambda > 0" /> でレゾルベントを評価する必要があります。ルーマー＝フィリップスの定理は、これを「散逸性（さんいつせい）」というエネルギー不等式と、1つの <InlineMath math="\lambda" /> での可解性に置き換えます。偏微分方程式への応用で最もよく使われる形です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">散逸作用素</h2>
            <p className="leading-relaxed">解のノルムが増えないための条件を、<InlineMath math="A" /> の言葉で表します。</p>

            <ContentBox type="definition" title="Definition 12.3-1 (散逸作用素)">
                <p>バナッハ空間の作用素 <InlineMath math="A" /> が、すべての <InlineMath math="x \in D(A)" /> と <InlineMath math="\lambda > 0" /> で</p>
                <BlockMath math="\|(\lambda - A)x\| \ge \lambda\|x\|" />
                <p>を満たすとき<b>散逸的（dissipative）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.3-1 (非正の掛け算作用素)">
                <p><InlineMath math="\mathrm{Re}\,m \le 0" /> の掛け算作用素は、<InlineMath math="|\lambda - m| \ge \lambda" /> なので散逸的である。</p>
            </ContentBox>
            <p className="leading-relaxed">ヒルベルト空間では、散逸性は内積の符号条件になります。</p>

            <ContentBox type="proposition" title="Proposition 12.3-1 (ヒルベルト空間の散逸性)">
                <p>ヒルベルト空間の作用素 <InlineMath math="A" /> が散逸的であることは、すべての <InlineMath math="x \in D(A)" /> で次が成り立つことと同値である。</p>
                <BlockMath math="\mathrm{Re}\,\langle Ax, x\rangle \le 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>展開すると <InlineMath math="\|(\lambda - A)x\|^2 - \lambda^2\|x\|^2 = \|Ax\|^2 - 2\lambda\,\mathrm{Re}\,\langle Ax,x\rangle" /> である。内積の条件があれば右辺は非負である。逆に右辺がすべての <InlineMath math="\lambda > 0" /> で非負ならば、<InlineMath math="\lambda" /> で割って <InlineMath math="\lambda \to \infty" /> とすると <InlineMath math="\mathrm{Re}\,\langle Ax,x\rangle \le 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="u' = Au" /> の解については <InlineMath math="\frac{d}{dt}\|u\|^2 = 2\,\mathrm{Re}\,\langle Au,u\rangle" /> なので、散逸性は「エネルギーが増えない」ことを意味します。</p>

            <ContentBox type="example" title="Example 12.3-2 (輸送作用素)">
                <p><InlineMath math="L^2(0,1)" /> で <InlineMath math="Au = -u'" />、<InlineMath math="D(A) = \{u \in H^1 \mid u(0) = 0\}" /> とする。部分積分より <InlineMath math="\mathrm{Re}\,\langle Au,u\rangle = -|u(1)|^2/2 \le 0" /> なので散逸的である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルーマー＝フィリップスの定理</h2>
            <p className="leading-relaxed">散逸性に、値域の条件を加えます。散逸性からは、方程式 <InlineMath math="(\lambda - A)u = f" /> の解の一意性と、解のノルムの評価が得られます。しかし、解が存在することまでは保証されません。そこで、1 つの <InlineMath math="\lambda" /> で値域が空間全体になることを要求します。</p>

            <ContentBox type="theorem" title="Theorem 12.3-1 (ルーマー＝フィリップスの定理)">
                <p><InlineMath math="A" /> をバナッハ空間 <InlineMath math="X" /> の稠密に定義された散逸作用素とする。<InlineMath math="A" /> が縮小 <InlineMath math="C_0" />半群を生成することは、ある <InlineMath math="\lambda_0 > 0" /> で <InlineMath math="\mathrm{Ran}(\lambda_0 - A) = X" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性はヒレ＝吉田の定理（Theorem 12.2-1）による。十分性を示す。散逸性と全射性より <InlineMath math="\lambda_0 - A" /> は全単射で逆は有界なので、<InlineMath math="A" /> は閉作用素である。<InlineMath math="\Lambda = (0,\infty) \cap \rho(A)" /> は <InlineMath math="\lambda_0" /> を含み、開集合である。閉であることを示す。<InlineMath math="\lambda_n \in \Lambda" />、<InlineMath math="\lambda_n \to \lambda > 0" /> とする。散逸性より <InlineMath math="\|R_{\lambda_n}\| \le 1/\lambda_n" /> である。Theorem 10.1-2 と同じ級数により、<InlineMath math="|\mu - \lambda_n| < \lambda_n" /> となる <InlineMath math="\mu" /> は <InlineMath math="\rho(A)" /> に属する。大きい <InlineMath math="n" /> では <InlineMath math="|\lambda - \lambda_n| < \lambda_n" /> なので <InlineMath math="\lambda \in \Lambda" /> である。<InlineMath math="(0,\infty)" /> は連結なので <InlineMath math="\Lambda = (0,\infty)" /> となる。散逸性から <InlineMath math="\|R_\lambda\| \le 1/\lambda" /> なので、Theorem 12.2-1 が適用できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">前の例の輸送作用素に、定理を適用します。</p>

            <ContentBox type="example" title="Example 12.3-3 (輸送半群)">
                <p>Example 12.3-2 の <InlineMath math="A" /> では、<InlineMath math="(1 - A)u = u + u' = f" /> は <InlineMath math="\displaystyle u(x) = \int_0^xe^{-(x-s)}f(s)\,ds" /> で解け、<InlineMath math="u \in D(A)" /> である。よって <InlineMath math="A" /> は縮小半群を生成する。実際、半群は <InlineMath math="x \ge t" /> で <InlineMath math="f(x-t)" />、<InlineMath math="x < t" /> で <InlineMath math="0" /> となる右への平行移動である。</p>
            </ContentBox>

            <Figure label="Figure 12.3-1" caption={<>輸送半群：右への平行移動。</>}>
                <Fig12_3_3 />
            </Figure>
            <p className="leading-relaxed">境界条件を忘れると、値域条件ではなく散逸性が崩れます。</p>

            <ContentBox type="example" title="Example 12.3-4 (境界条件の役割)">
                <p><InlineMath math="D(A) = H^1(0,1)" /> とすると <InlineMath math="\mathrm{Re}\,\langle -u',u\rangle = (|u(0)|^2 - |u(1)|^2)/2" /> は正になりうるので散逸的でない。流入側の境界値を指定しないと、解は定まらない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">随伴を使う判定法</h2>
            <p className="leading-relaxed">値域の条件は、随伴の散逸性で確かめることもできます。</p>

            <ContentBox type="corollary" title="Corollary 12.3-1 (随伴による判定)">
                <p>ヒルベルト空間の稠密に定義された閉作用素 <InlineMath math="A" /> について、<InlineMath math="A" /> と <InlineMath math="A^\ast" /> がともに散逸的ならば、<InlineMath math="A" /> は縮小 <InlineMath math="C_0" />半群を生成する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>散逸性より <InlineMath math="\|(1 - A)x\| \ge \|x\|" /> なので、閉性と合わせて <InlineMath math="\mathrm{Ran}(1 - A)" /> は閉である。その直交補空間は <InlineMath math="\mathrm{Ker}(1 - A^\ast)" /> で、<InlineMath math="A^\ast" /> の散逸性より <InlineMath math="\{0\}" /> である。よって <InlineMath math="1 - A" /> は全射で、Theorem 12.3-1 が使える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">自己共役作用素から作られる半群を確認します。</p>

            <ContentBox type="example" title="Example 12.3-5 (歪自己共役と負の自己共役)">
                <p><InlineMath math="H" /> が自己共役ならば、<InlineMath math="A = iH" /> と <InlineMath math="A^\ast = -iH" /> はともに <InlineMath math="\mathrm{Re}\,\langle Ax,x\rangle = 0" /> を満たすので、<InlineMath math="iH" /> は縮小半群を生成する。<InlineMath math="H \ge 0" /> ならば <InlineMath math="-H" /> も縮小半群 <InlineMath math="e^{-tH}" /> を生成する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="弱解との組み合わせ">
                <p>偏微分方程式では、散逸性は部分積分によるエネルギー評価で確かめ、値域条件 <InlineMath math="(\lambda - A)u = f" /> は楕円型方程式の弱解としてラックス＝ミルグラムの定理（Theorem 7.5-2）で解くのが標準的な手順です。これにより、拡散方程式、減衰のある波動方程式などの初期値問題の適切性が示されます（偏微分方程式）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§12.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>散逸性は <InlineMath math="\|(\lambda - A)x\| \ge \lambda\|x\|" /> で、ヒルベルト空間では <InlineMath math="\mathrm{Re}\,\langle Ax,x\rangle \le 0" /> である（Proposition 12.3-1）。</li>
                    <li>稠密な散逸作用素は、値域条件を満たせば縮小半群を生成する（Theorem 12.3-1）。</li>
                    <li><InlineMath math="A" /> と <InlineMath math="A^\ast" /> の散逸性からも生成が従う（Corollary 12.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
