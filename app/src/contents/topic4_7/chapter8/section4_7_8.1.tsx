import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CharacteristicClassesMotivation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ベクトル束が自明かどうかは、変換関数からは判定しにくい問題です。たとえば、球面 <InlineMath math="S^2" /> の接束が自明でないことは、「毛玉の定理」として知られますが、その証明は自明ではありません。特性類は、ベクトル束に、底空間のコホモロジー類を対応させ、束が自明でないことを、コホモロジーの計算に帰着させる道具です。本節では、特性類の定義と最も基本的な性質を述べ、<InlineMath math="S^2" /> 上の直線束を例に、特性類が必要な理由を確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特性類とは何か</h2>
            <p className="leading-relaxed">束の引き戻しとの整合性が、特性類の本質です。ここでは、階数 <InlineMath math="r" /> の複素ベクトル束を考えます。</p>

            <ContentBox type="definition" title="Definition 8.1-1 (特性類)">
                <p>各多様体 <InlineMath math="M" /> 上の階数 <InlineMath math="r" /> の複素ベクトル束 <InlineMath math="E" /> に対し、ド・ラーム・コホモロジー類 <InlineMath math="c(E) \in H^*_{\mathrm{dR}}(M)" /> を対応させる規則 <InlineMath math="c" /> が、次を満たすとき、<b>特性類（characteristic class）</b>という。滑らかな写像 <InlineMath math="f : N \to M" /> に対し、次が成り立つ。</p>
                <BlockMath math="c(f^*E) = f^*c(E)" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (階数と零類)">
                <p><InlineMath math="c(E) = \mathrm{rank}\,E \in H^0_{\mathrm{dR}}(M)" />（定数関数）は、<InlineMath math="\mathrm{rank}\,f^*E = \mathrm{rank}\,E" /> なので、特性類である。<InlineMath math="c(E) = 0" /> も、特性類である。これらは自明な例で、束の情報を何も捉えない。</p>
            </ContentBox>
            <p className="leading-relaxed">自然性から、特性類について、次の最初の性質が従います。</p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (自明な束の特性類)">
                <p>(1) 同型なベクトル束の特性類は、等しい。</p>
                <p>(2) 自明な束 <InlineMath math="E = M\times\mathbb{C}^r" /> に対し、<InlineMath math="c(E)" /> の正の次数の成分は、<InlineMath math="0" /> である。</p>
                <p>(3) したがって、正の次数に零でない成分をもつ束は、自明でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 同型 <InlineMath math="\phi : E \to E'" /> は、恒等写像 <InlineMath math="\mathrm{id}_M" /> による引き戻しの同一視 <InlineMath math="E \cong \mathrm{id}_M^*E'" /> を与えるので、<InlineMath math="c(E) = c(E')" /> である。</p>
                <p>(2) <InlineMath math="E = f^*(\mathbb{C}^r)" />、<InlineMath math="f : M \to \{pt\}" />（定値写像）である。<InlineMath math="H^k_{\mathrm{dR}}(\{pt\}) = 0" />（<InlineMath math="k > 0" />）なので、<InlineMath math="c(E) = f^*c(\mathbb{C}^r)" /> の正の次数の成分は <InlineMath math="0" /> である。</p>
                <p>(3) (2) の対偶である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、特性類が検出するものを見ます。</p>

            <ContentBox type="example" title="Example 8.1-2 (特性類が検出するもの)">
                <p>次節以降で構成する第1チャーン類 <InlineMath math="c_1" /> は、<InlineMath math="S^2" /> 上の直線束 <InlineMath math="L_k" /> に対し、<InlineMath math="\displaystyle\int_{S^2}c_1(L_k) = k" /> を与える（Proposition 8.3-2）。<InlineMath math="k \ne 0" /> ならば、Proposition 8.1-1 (3) により、<InlineMath math="L_k" /> は自明でない。たとえば、ホップ束に付随する直線束 <InlineMath math="\gamma = L_{-1}" /> は自明でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">球面上の直線束の分類</h2>
            <p className="leading-relaxed">§7.1 で定義した直線束 <InlineMath math="L_k" />（変換関数 <InlineMath math="g_{NS}(w) = w^k" />）は、<InlineMath math="S^2 = \mathbb{C}P^1" /> 上の、すべての複素直線束を尽くします。ここに現れる整数 <InlineMath math="k" /> が、第1チャーン数の最も単純な例です。</p>

            <ContentBox type="proposition" title={<span>Proposition 8.1-2 (<InlineMath math="S^2" /> 上の直線束)</span>}>
                <p><InlineMath math="S^2" /> 上の複素直線束は、ある <InlineMath math="k \in \mathbb{Z}" /> に対し <InlineMath math="L_k" /> と同型である。<InlineMath math="L_k \cong L_l" /> ならば <InlineMath math="k = l" /> である（後者の証明は、Proposition 8.3-2）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="S^2" /> を、北半球と南半球の閉円板 <InlineMath math="D_N,D_S" /> で覆うと、円板上の直線束は、円板が可縮なので自明である。よって、直線束は、境界の円周 <InlineMath math="S^1" /> 上の、変換関数 <InlineMath math="g : S^1 \to \mathbb{C}^\times" /> で定まる。<InlineMath math="g" /> は、ホモトピーで <InlineMath math="|g| = 1" /> としてよく、<InlineMath math="S^1 \to U(1) = S^1" /> の写像度 <InlineMath math="k" /> で分類される。自明化の取り替え <InlineMath math="g \mapsto h_Ng\,h_S^{-1}" />（<InlineMath math="h_N,h_S" /> は、円板に拡張されるので、写像度 <InlineMath math="0" />）は、写像度を変えない。写像度 <InlineMath math="k" /> の <InlineMath math="g" /> は、<InlineMath math="w \mapsto w^k" /> とホモトピックで、これが <InlineMath math="L_k" /> である。ホモトピックな変換関数は、同型な束を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、接束 TS^2を見ます。</p>

            <ContentBox type="example" title={<span>Example 8.1-3 (接束 <InlineMath math="TS^2" />)</span>}>
                <p>実2次元の接束 <InlineMath math="TS^2" /> は、<InlineMath math="S^2" /> の複素構造（向きと計量から定まる、90度回転 <InlineMath math="J" />）により、複素直線束とみなせて、<InlineMath math="TS^2 \cong L_2" /> である（Example 7.1-6）。<InlineMath math="k = 2" /> は、<InlineMath math="S^2" /> のオイラー標数 <InlineMath math="\chi(S^2) = 2" /> に等しい。この一致は偶然ではなく、第8.4節のガウス＝ボンネ＝チャーンの定理で説明される。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特性類の構成方針</h2>
            <p className="leading-relaxed">特性類の構成には、位相的な方法と、微分形式による方法があります。本章では、後者を取ります。つまり、ベクトル束に接続を選び、その曲率形式の多項式として、閉形式を作ります。この閉形式のコホモロジー類が、接続の選び方によらないことが、鍵になります。</p>

            <ContentBox type="remark" title="特性類の2つの構成">
                <p>特性類には、(a) 分類空間 <InlineMath math="BU(r)" /> のコホモロジーから、ベクトル束の分類写像による引き戻しで作る位相的な構成と、(b) 曲率形式から作るチャーン＝ウェイユ理論があります。(a) は整数係数の類を与え、(b) は実係数のド・ラーム類を与えます。両者は、実係数では一致します。本書では (b) を、第8.2節で構成し、第8.3節以降で、具体的な類を計算します。(a) による構成は、扱いません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>特性類は、引き戻しと可換な、ベクトル束からコホモロジー類への対応で、同型な束は等しい類をもち、自明な束の正の次数の成分は <InlineMath math="0" /> である（Definition 8.1-1、Proposition 8.1-1）。</li>
                    <li><InlineMath math="S^2" /> 上の直線束は <InlineMath math="L_k" /> で分類され、<InlineMath math="TS^2 \cong L_2" /> である（Proposition 8.1-2）。</li>
                    <li>次節で、曲率形式から特性類を構成する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
