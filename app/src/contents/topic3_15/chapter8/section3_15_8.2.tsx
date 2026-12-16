import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_2_1 } from '../figures/Figures';

export default function TransfiniteInductionAndRecursion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">自然数の数学的帰納法と漸化式による定義は、順序数全体に拡張できます。本節ではこの超限帰納法と超限再帰を証明し、非可算な順序数の存在を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超限帰納法</h2>
            <p className="leading-relaxed">帰納法の根拠は、空でない順序数の集まりに最小元があることです。ふつうの帰納法では、<InlineMath math="n" /> で成り立てば <InlineMath math="n + 1" /> でも成り立つことを示しました。順序数には、<InlineMath math="\omega" /> のように直前の数をもたないものがあります。そこで超限帰納法では、「<InlineMath math="\alpha" /> より小さいすべての順序数で成り立てば、<InlineMath math="\alpha" /> でも成り立つ」ことを示します。</p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (超限帰納法)">
                <p>順序数についての性質 <InlineMath math="P" /> が、すべての順序数 <InlineMath math="\alpha" /> について「すべての <InlineMath math="\beta < \alpha" /> で <InlineMath math="P(\beta)" /> ならば <InlineMath math="P(\alpha)" />」を満たすならば、すべての順序数が <InlineMath math="P" /> をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P(\alpha)" /> が成り立たない順序数があるとする。<InlineMath math="\alpha" /> 以下でそのような順序数の全体は空でない集合なので、最小元 <InlineMath math="\mu" /> をもつ（Theorem 8.1-1）。最小性により、すべての <InlineMath math="\beta < \mu" /> で <InlineMath math="P(\beta)" /> が成り立つ。仮定により <InlineMath math="P(\mu)" /> が成り立ち、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">実際に使うときは、順序数を3種類に分けるのが便利です。すなわち、<InlineMath math="0" />、ある順序数の次の数、そのどちらでもない数です。3 つ目の種類では、それより小さい順序数の全体を見て値を決めることになります。</p>

            <ContentBox type="definition" title="Definition 8.2-1 (後続順序数と極限順序数)">
                <p><InlineMath math="\alpha + 1 = \alpha \cup \{\alpha\}" /> の形の順序数を<b>後続順序数（successor ordinal）</b>という。<InlineMath math="0" /> でも後続順序数でもない順序数を<b>極限順序数（limit ordinal）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-1 (最初の極限順序数)">
                <p><InlineMath math="\omega" /> は最小の極限順序数である。<InlineMath math="\omega + 1" />、<InlineMath math="\omega + 2" /> は後続順序数で、<InlineMath math="\omega + \omega" /> は2番目の極限順序数である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超限再帰</h2>
            <p className="leading-relaxed">「<InlineMath math="\alpha" /> より小さいところでの値から、<InlineMath math="\alpha" /> での値を定める」という定義が、矛盾なくできることを示します。</p>

            <ContentBox type="theorem" title="Theorem 8.2-2 (超限再帰定理)">
                <p>各集合に集合を対応させる操作 <InlineMath math="F" />（論理式で定義されるもの）に対し、すべての順序数 <InlineMath math="\alpha" /> で次を満たす操作 <InlineMath math="G" /> がただ一つ存在する。</p>
                <BlockMath math="G(\alpha) = F(G \restriction \alpha)" />
                <p>ここで <InlineMath math="G \restriction \alpha" /> は、<InlineMath math="G" /> を <InlineMath math="\alpha" /> に制限した写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義域が順序数 <InlineMath math="\delta" /> で、すべての <InlineMath math="\beta < \delta" /> で <InlineMath math="g(\beta) = F(g \restriction \beta)" /> を満たす写像 <InlineMath math="g" /> を近似と呼ぶ。2つの近似は、共通の定義域で一致する。異なる値をとる最小の <InlineMath math="\beta" /> があるとすると、<InlineMath math="\beta" /> より小さいところで一致するので、<InlineMath math="\beta" /> での値も一致するからである。</p>
                <p>次に、すべての <InlineMath math="\delta" /> に定義域 <InlineMath math="\delta" /> の近似があることを超限帰納法で示す。<InlineMath math="\delta = 0" /> は空写像でよい。<InlineMath math="\delta = \beta + 1" /> のときは、定義域 <InlineMath math="\beta" /> の近似 <InlineMath math="g" /> に値 <InlineMath math="F(g)" /> を追加する。<InlineMath math="\delta" /> が極限のときは、一意性と置換公理により、小さい定義域の近似の合併がとれる。</p>
                <p><InlineMath math="G(\alpha)" /> を、定義域に <InlineMath math="\alpha" /> を含む近似の <InlineMath math="\alpha" /> での値と定めればよい。一意性も同じ帰納法で従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 8.2-2 (累積階層)">
                <p>超限再帰により、次の集合の列が定義できる。</p>
                <BlockMath math="\begin{aligned} V_0 &= \emptyset, \\ V_{\alpha + 1} &= \mathcal{P}(V_\alpha), \\ V_\lambda &= \bigcup_{\alpha < \lambda} V_\alpha \quad (\lambda \text{ は極限}) \end{aligned}" />
                <p>正則性公理のもとで、すべての集合はいずれかの <InlineMath math="V_\alpha" /> に属する。</p>
            </ContentBox>

            <Figure label="Figure 8.2-1" caption={<>累積階層の最初の段階 <InlineMath math="V_0,\dots,V_4" /> と元の個数。</>}>
                <Fig8_2_1 />
            </Figure>
            <p className="leading-relaxed">順序数の算術も、再帰の式で表せます。Definition 8.1-2 では、和を、整列集合を並べたものの順序型として定めました。次の命題は、同じ和が、自然数の足し算と同じ形の漸化式で計算できることを述べます。極限順序数での値は、上限で与えられます。</p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (和の再帰的な性質)">
                <p>順序数 <InlineMath math="\alpha, \beta" /> と極限順序数 <InlineMath math="\lambda" /> について次が成り立つ。</p>
                <p>(1)</p>
                <BlockMath math="\alpha + 0 = \alpha" />
                <p>(2)</p>
                <BlockMath math="\alpha + (\beta + 1) = (\alpha + \beta) + 1" />
                <p>(3)</p>
                <BlockMath math="\alpha + \lambda = \sup_{\beta < \lambda} (\alpha + \beta)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は <InlineMath math="\alpha" /> の後に何も並べないことから、(2) は Proposition 8.1-1 (1) からわかる。(3) の左辺の整列集合は、<InlineMath math="\alpha" /> の後に <InlineMath math="\lambda" /> を並べたものである。<InlineMath math="\lambda" /> は極限順序数なので最大元をもたず、全体は始切片 <InlineMath math="\alpha + \beta" />（<InlineMath math="\beta < \lambda" />）の合併になる。順序数の増加する合併は、その上限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 8.2-3 (上限による計算)">
                <p>(3) により <InlineMath math="\displaystyle 1 + \omega = \sup_{n < \omega} (1 + n) = \omega" /> である。一方、第1引数については連続でなく、<InlineMath math="\displaystyle \sup_{n < \omega} (n + 1) = \omega" /> は <InlineMath math="\omega + 1" /> と異なる。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、再帰と置換公理を使って、どんな集合よりも「長い」順序数があることを示します。</p>

            <ContentBox type="theorem" title="Theorem 8.2-3 (ハルトークスの定理)">
                <p>任意の集合 <InlineMath math="X" /> に対し、<InlineMath math="X" /> への単射をもたない順序数が存在する。この定理は選択公理を使わない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> への単射をもつ順序数の全体を考える。そのような順序数 <InlineMath math="\alpha" /> は、<InlineMath math="X" /> の部分集合上の整列順序で、順序型が <InlineMath math="\alpha" /> のものに対応する。<InlineMath math="X" /> の部分集合上の整列順序の全体は、<InlineMath math="\mathcal{P}(X \times X)" /> の部分集合なので集合である。置換公理により、それらの順序型の全体 <InlineMath math="h" /> も集合である。</p>
                <p><InlineMath math="h" /> は推移的な順序数の集合なので、それ自身が順序数である。<InlineMath math="h" /> が <InlineMath math="X" /> への単射をもてば <InlineMath math="h \in h" /> となり矛盾する。よって <InlineMath math="h" /> は <InlineMath math="X" /> への単射をもたない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">例を通して、内容を確認しましょう。</p>

            <ContentBox type="example" title="Example 8.2-4 (最小の非可算順序数)">
                <p><InlineMath math="X = \omega" /> とすると、得られる <InlineMath math="h" /> は、可算な順序数の全体である。これを <InlineMath math="\omega_1" /> と書く。<InlineMath math="\omega_1" /> は最小の非可算順序数である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\omega_1" /> の存在には、実数の存在も選択公理も使っていません。</p>

            <ContentBox type="remark" title="グッドスタインの定理">
                <p>超限順序数は、有限の数についての定理の証明にも現れます。自然数を「遺伝的な底の表示」で書き、底を増やして <InlineMath math="1" /> を引く操作を繰り返すと、数は爆発的に大きくなりますが、必ず <InlineMath math="0" /> に到達します（グッドスタインの定理）。証明は、各段階に減少する順序数を対応させます。この定理は PA では証明できないことが知られており、不完全性の自然な例になっています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>超限帰納法は、順序数の最小元の存在に基づく。</li>
                    <li>順序数は、<InlineMath math="0" />、後続順序数、極限順序数に分けられる。</li>
                    <li>超限再帰により、前の値から次の値を定める操作が一意に存在する。</li>
                    <li>どの集合にも、そこへ単射できない順序数がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
