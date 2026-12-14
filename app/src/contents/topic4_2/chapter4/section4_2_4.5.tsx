import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_5_2, Fig4_5_3 } from '../figures/Figures';

export default function BoundaryAndSchwarzChristoffel() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">リーマンの写像定理は、領域の内部の対応だけを述べています。境界値問題に使うには、写像が境界でどう振る舞うかを知る必要があります。本節では、境界対応の定理、鏡像の原理、そして多角形領域への写像の公式を扱います。</p>

            <p className="leading-relaxed">内部の対応を境界の対応へ広げます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">写像が境界まで連続に延びれば、境界で与えた条件を、写した先の境界の条件として扱えます。いつそれが可能かは、境界の形で決まります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">境界対応</h2>
            <p className="leading-relaxed">単純閉曲線（ジョルダン曲線）で囲まれた有界領域を<b>ジョルダン領域</b>といいます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (カラテオドリの定理)">
                <p><InlineMath math="D" /> をジョルダン領域、<InlineMath math="f : \mathbb{D} \to D" /> を双正則写像とする。<InlineMath math="f" /> は閉包の間の同相写像</p>
                <BlockMath math="\overline{\mathbb{D}} \to \overline{D}" />
                <p>に一意に拡張される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="\zeta" /> を単位円周の点とする。<InlineMath math="\zeta" /> を中心とする半径 <InlineMath math="r" /> の円弧の像の長さ <InlineMath math="L(r)" /> は、コーシー＝シュワルツの不等式と面積公式（Theorem 4.1-2）より</p>
                <BlockMath math="\int_0^1 \frac{L(r)^2}{r}\,dr \le \pi\,\mathrm{Area}(D)" />
                <p>を満たす。左辺が有限だから、<InlineMath math="L(r_n) \to 0" /> となる <InlineMath math="r_n \to 0" /> がある。像の弧は境界の2点を結び、ジョルダン曲線の性質から、弧で切り取られる小さい側の直径は <InlineMath math="0" /> に近づく。これより <InlineMath math="f" /> は <InlineMath math="\zeta" /> で極限をもち、連続に拡張される。同じ議論を逆写像に適用すると、拡張が単射であることがわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">境界がジョルダン曲線でない場合は、拡張できないことがあります。たとえば切れ目のある円板では、切れ目の両側が円周の別々の点に対応します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鏡像の原理</h2>
            <p className="leading-relaxed">境界の一部が線分や円弧で、そこに沿って写像が実数値などの条件を満たせば、境界を越えて解析接続できます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (シュワルツの鏡像の原理)">
                <p><InlineMath math="U" /> を実軸に関して対称な領域とし、<InlineMath math="U^+ = U \cap \mathbb{H}" />、<InlineMath math="I = U \cap \mathbb{R}" /> とする。<InlineMath math="f" /> が <InlineMath math="U^+ \cup I" /> で連続、<InlineMath math="U^+" /> で正則、<InlineMath math="I" /> で実数値ならば、</p>
                <BlockMath math="F(z) = \overline{f(\overline{z})} \quad (\mathrm{Im}\,z < 0)" />
                <p>で下半分を定めると、<InlineMath math="f" /> と合わせて <InlineMath math="U" /> 上の正則関数になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>下半分で <InlineMath math="F" /> は正則である。<InlineMath math="I" /> 上では <InlineMath math="f" /> が実数値だから上下の定義が連続につながる。<InlineMath math="U" /> 内の三角形の周に沿う積分は、実軸で分割すると、上側と下側の多角形の積分の和になる。各々は実軸から <InlineMath math="\varepsilon" /> 離した曲線の積分の極限で、コーシーの定理より <InlineMath math="0" /> である。モレラの定理より正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">円周や一般の直線に関する鏡像は、メビウス変換で実軸の場合に帰着します。</p>

            <ContentBox type="example" title="Example 4.5-1 (単位円に関する鏡像)">
                <p><InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への双正則写像 <InlineMath math="f" /> は、境界まで連続で円周を円周に写すので、</p>
                <BlockMath math="F(z) = \frac{1}{\overline{f(1/\overline{z})}} \quad (|z| > 1)" />
                <p>により <InlineMath math="\hat{\mathbb{C}}" /> の有理型関数に接続される。したがって <InlineMath math="f" /> はメビウス変換である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">鏡像の原理は、写像の境界での振る舞いから、写像そのものの形を決める強力な道具です。境界が折れ線の場合には、具体的な公式が得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">シュワルツ＝クリストッフェル変換</h2>
            <p className="leading-relaxed">上半平面から多角形の内部への写像は、積分で表せます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-3 (シュワルツ＝クリストッフェルの公式)">
                <p><InlineMath math="P" /> を内角が <InlineMath math="\alpha_k\pi" />（<InlineMath math="0 < \alpha_k < 2" />）の多角形の内部とし、<InlineMath math="f : \mathbb{H} \to P" /> を双正則で、頂点に対応する点 <InlineMath math="x_1 < \cdots < x_n" /> がすべて有限とする。このとき定数 <InlineMath math="A, C" /> があって次が成り立つ。</p>
                <BlockMath math="f(z) = A + C\int_{z_0}^z \prod_{k=1}^n (\zeta - x_k)^{\alpha_k - 1}\,d\zeta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.5-1 より <InlineMath math="f" /> は実軸と <InlineMath math="\infty" /> まで連続で、各区間 <InlineMath math="(x_k, x_{k+1})" /> を辺に写す。辺を含む直線に関する鏡像により、<InlineMath math="f" /> は区間を越えて下半平面へ接続できる。別の区間を通って戻ると、結果は <InlineMath math="af + b" />（鏡映2回の合成）の形になるので、<InlineMath math="g = f''/f'" /> は一価である。<InlineMath math="f' \ne 0" /> だから <InlineMath math="g" /> は区間の内部で正則である。</p>
                <p><InlineMath math="x_k" /> の近くでは、<InlineMath math="(f(z) - f(x_k))^{1/\alpha_k}" /> が角を平らな角に直すので、鏡像の原理で <InlineMath math="x_k" /> を中心に正則かつ <InlineMath math="1" /> 位の零点をもつ。よって <InlineMath math="f(z) - f(x_k) = (z - x_k)^{\alpha_k}h(z)" />、<InlineMath math="h(x_k) \ne 0" /> となり、<InlineMath math="g" /> は <InlineMath math="x_k" /> に留数 <InlineMath math="\alpha_k - 1" /> の1位の極をもつ。</p>
                <p><InlineMath math="\infty" /> は辺の内部に対応するので <InlineMath math="f" /> は <InlineMath math="\infty" /> で正則であり、<InlineMath math="g(z) = O(1/z)" /> で <InlineMath math="0" /> に近づく。したがって</p>
                <BlockMath math="g(z) - \sum_{k=1}^n \frac{\alpha_k - 1}{z - x_k}" />
                <p>は有界な整関数で、<InlineMath math="\infty" /> で <InlineMath math="0" /> だから恒等的に <InlineMath math="0" /> である。2回積分して公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">外角の和が <InlineMath math="2\pi" /> であることから <InlineMath math="\displaystyle \sum(1 - \alpha_k) = 2" /> です。1つの頂点を <InlineMath math="\infty" /> に対応させる場合は、その因子を除いた式になります。</p>

            <ContentBox type="example" title="Example 4.5-2 (半帯状領域)">
                <p>頂点を <InlineMath math="x_1 = -1" />、<InlineMath math="x_2 = 1" /> にとり、内角を <InlineMath math="\pi/2" />、<InlineMath math="\pi/2" />、第3の頂点を <InlineMath math="\infty" /> に対応させると</p>
                <BlockMath math="f(z) = \int_0^z \frac{d\zeta}{\sqrt{1 - \zeta^2}} = \arcsin z" />
                <p>となり、<InlineMath math="\mathbb{H}" /> は半帯状領域 <InlineMath math="\{|\mathrm{Re}\,w| < \pi/2, \mathrm{Im}\,w > 0\}" /> に写る。</p>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption={<><InlineMath math="\arcsin z" /> による半帯状領域への写像。</>}>
                <Fig4_5_2 />
            </Figure>
            <p className="leading-relaxed">長方形の場合は、初等関数では表せない積分になります。</p>

            <ContentBox type="example" title="Example 4.5-3 (長方形と楕円積分)">
                <p><InlineMath math="0 < k < 1" /> とし、頂点に対応する点を <InlineMath math="\pm 1, \pm 1/k" />、内角をすべて <InlineMath math="\pi/2" /> とすると</p>
                <BlockMath math="f(z) = \int_0^z \frac{d\zeta}{\sqrt{(1-\zeta^2)(1-k^2\zeta^2)}}" />
                <p>で、像は長方形である。これは第1種楕円積分で、逆関数は2重周期をもつ楕円関数になる。</p>
            </ContentBox>

            <Figure label="Figure 4.5-2" caption={<>上半平面から長方形への写像。</>}>
                <Fig4_5_3 />
            </Figure>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="楕円関数への入口">
                <p>長方形の写像の逆関数を鏡像の原理で繰り返し接続すると、平面全体の有理型関数が得られ、2つの方向の周期をもちます。こうして楕円関数は等角写像から自然に現れます。楕円関数論では、この2重周期性を出発点に理論を組み立てます。</p>
            </ContentBox>
            <p className="leading-relaxed">境界の形から写像の振る舞いがわかるようになりました。次節では、基本的な写像を組み合わせて、具体的な領域を扱います。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ジョルダン領域への双正則写像は境界まで同相に拡張される（Theorem 4.5-1）。</li>
                    <li>実軸で実数値の正則関数は、鏡像により接続される（Theorem 4.5-2）。</li>
                    <li>上半平面から多角形への写像は、べきの積の積分で表される（Theorem 4.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
