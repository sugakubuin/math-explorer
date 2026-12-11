import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_4_1 } from '../figures/Figures';

export default function ContinuumHypothesis() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">実数の濃度 <InlineMath math="2^{\aleph_0}" /> は、アレフ数の列の何番目でしょうか。カントールは、自然数の次の大きさ、すなわち <InlineMath math="\aleph_1" /> だと予想しました。本節ではこの連続体仮説と、それが ZFC では決定できないことを扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続体仮説</h2>
            <p className="leading-relaxed">予想を正確に述べます。</p>

            <ContentBox type="definition" title="Definition 8.4-1 (連続体仮説)">
                <p>命題 <InlineMath math="2^{\aleph_0} = \aleph_1" /> を<b>連続体仮説（continuum hypothesis、CH）</b>という。すべての順序数 <InlineMath math="\alpha" /> について <InlineMath math="2^{\aleph_\alpha} = \aleph_{\alpha + 1}" /> であるという命題を<b>一般連続体仮説（generalized continuum hypothesis、GCH）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (有限の場合との違い)">
                <p>有限の <InlineMath math="n \geq 2" /> では <InlineMath math="2^n" /> と <InlineMath math="n" /> の間に多くの数がある。GCH は、無限基数ではその間に基数がまったくない、と主張している。</p>
            </ContentBox>
            <p className="leading-relaxed">連続体仮説は、実数の部分集合の言葉で言い換えられます。</p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (部分集合による言い換え)">
                <p>ZFC で、CH は次の命題と同値である。「<InlineMath math="\mathbb{R}" /> の非可算な部分集合は、すべて <InlineMath math="\mathbb{R}" /> と全単射をもつ。」</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>CH を仮定する。非可算な <InlineMath math="A \subseteq \mathbb{R}" /> は <InlineMath math="\aleph_1 \leq |A| \leq 2^{\aleph_0} = \aleph_1" /> を満たすので、<InlineMath math="|A| = |\mathbb{R}|" /> である。</p>
                <p>逆に命題を仮定する。<InlineMath math="\aleph_1 \leq 2^{\aleph_0} = |\mathbb{R}|" /> なので、濃度 <InlineMath math="\aleph_1" /> の <InlineMath math="A \subseteq \mathbb{R}" /> がある。<InlineMath math="A" /> は非可算なので <InlineMath math="|A| = |\mathbb{R}|" /> であり、<InlineMath math="2^{\aleph_0} = \aleph_1" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">そこで、具体的な形の部分集合から調べるのが自然です。閉集合については、仮説どおりの結論が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (閉集合の連続体仮説)">
                <p><InlineMath math="\mathbb{R}" /> の非可算な閉集合 <InlineMath math="F" /> の濃度は <InlineMath math="2^{\aleph_0}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>どの近傍も <InlineMath math="F" /> の点を非可算個含むような <InlineMath math="F" /> の点（凝縮点）の全体を <InlineMath math="P" /> とする。<InlineMath math="F \setminus P" /> の各点は、<InlineMath math="F" /> と可算個の点でしか交わらない有理数端点の区間に含まれる。そのような区間は可算個なので、<InlineMath math="F \setminus P" /> は可算である。よって <InlineMath math="P" /> は非可算で、<InlineMath math="P" /> の点のどの近傍にも <InlineMath math="P" /> の点が非可算個ある。</p>
                <p>有限の <InlineMath math="0, 1" /> 列 <InlineMath math="s" /> ごとに、内部が <InlineMath math="P" /> と交わる閉区間 <InlineMath math="I_s" /> を作る。<InlineMath math="I_s" /> の内部には <InlineMath math="P" /> の相異なる2点があるので、それらを中心とする交わらない短い閉区間 <InlineMath math="I_{s0}, I_{s1} \subset I_s" /> がとれ、長さは <InlineMath math="s" /> の長さとともに <InlineMath math="0" /> に近づくようにできる。無限列 <InlineMath math="a" /> ごとに、入れ子の区間の共通部分はただ1点であり、その点は <InlineMath math="F" /> の点の極限なので <InlineMath math="F" /> に属する。異なる列には異なる点が対応するので、<InlineMath math="2^{\aleph_0} \leq |F|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 8.4-2 (カントール集合)">
                <p>カントールの3進集合は、長さの合計が <InlineMath math="0" /> であるが、非可算な閉集合なので、実数全体と同じ濃度をもつ。</p>
            </ContentBox>

            <Figure label="Figure 8.4-1" caption={<>カントールの 3 進集合の構成。</>}>
                <Fig8_4_1 />
            </Figure>
            <p className="leading-relaxed">一方、<InlineMath math="2^{\aleph_0}" /> が取れない値もあります。</p>

            <ContentBox type="theorem" title="Theorem 8.4-2 (ケーニヒの定理の一例)">
                <p>次が成り立つ。</p>
                <BlockMath math="2^{\aleph_0} \neq \aleph_\omega" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\aleph_\omega^{\aleph_0} > \aleph_\omega" /> を示す。写像 <InlineMath math="f_\xi \colon \omega \to \aleph_\omega" />（<InlineMath math="\xi < \aleph_\omega" />）を任意にとる。各 <InlineMath math="n" /> で、値の集合 <InlineMath math="\{f_\xi(n) \mid \xi < \aleph_n\}" /> の濃度は <InlineMath math="\aleph_n" /> 以下なので、<InlineMath math="\aleph_\omega" /> の元で含まれないものがある。その最小のものを <InlineMath math="g(n)" /> とする。<InlineMath math="\xi < \aleph_n" /> ならば <InlineMath math="g(n) \neq f_\xi(n)" /> である。任意の <InlineMath math="\xi < \aleph_\omega" /> はある <InlineMath math="\aleph_n" /> より小さいので、<InlineMath math="g" /> はどの <InlineMath math="f_\xi" /> とも異なる。</p>
                <p>一方、<InlineMath math="(2^{\aleph_0})^{\aleph_0} = 2^{\aleph_0 \cdot \aleph_0} = 2^{\aleph_0}" /> である。<InlineMath math="2^{\aleph_0} = \aleph_\omega" /> ならば <InlineMath math="\aleph_\omega^{\aleph_0} = \aleph_\omega" /> となり、上に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 8.4-3 (許される値)">
                <p>ZFC と矛盾しない <InlineMath math="2^{\aleph_0}" /> の値には、<InlineMath math="\aleph_1" />、<InlineMath math="\aleph_2" />、<InlineMath math="\aleph_{\omega + 1}" /> などがある。一方 <InlineMath math="\aleph_\omega" /> のように、可算個のより小さい基数の上限になる値はとれない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ZFC からの独立性</h2>
            <p className="leading-relaxed">連続体仮説は、ヒルベルトが1900年に挙げた23の問題の第1番でした。答えは「ZFC では決まらない」というものでした。</p>

            <ContentBox type="theorem" title="Theorem 8.4-3 (ゲーデルとコーエンの定理)">
                <p>ZFC が無矛盾ならば、ZFC から CH は証明も反証もできない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。完全な証明は公理的集合論の準備を要するので省略する。反証できないこと：ゲーデルは、構成可能宇宙 <InlineMath math="L" /> で GCH が成り立つことを示した。<InlineMath math="L" /> の実数はすべて可算の段階で構成されるので、その個数は <InlineMath math="\aleph_1" /> になる。</p>
                <p>証明できないこと：コーエンは強制法により、ZFC の可算モデル <InlineMath math="M" /> に、<InlineMath math="M" /> にない実数を <InlineMath math="M" /> の <InlineMath math="\aleph_2" /> 個分付け加えた拡大モデル <InlineMath math="M[G]" /> を作った。付け加える条件の集合の性質（可算鎖条件）により、基数がつぶれないので、<InlineMath math="M[G]" /> で <InlineMath math="2^{\aleph_0} \geq \aleph_2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">例を通して、内容を確認しましょう。</p>

            <ContentBox type="example" title="Example 8.4-4 (平行線公理との比較)">
                <p>平行線公理が他の公理から独立であることは、非ユークリッド幾何のモデルを作って示された。CH の独立性も同じく、CH が成り立つモデルと成り立たないモデルを作ることで示される。ただし、集合論のモデルの構成には、はるかに精密な技術が必要である。</p>
            </ContentBox>
            <p className="leading-relaxed">独立性の証明は、健全性定理に基づく「モデルを作れば証明できないことがわかる」という本科目の方法の、最も深い応用です。</p>

            <ContentBox type="remark" title="連続体仮説は解決したのか">
                <p>独立性は、問題の終わりではなく、新しい公理を探す出発点になりました。巨大基数の公理は ZFC を強めますが、CH の真偽は決定しません。ウッディンをはじめとする研究者は、CH の否定や肯定を支持する新しい原理を提案しており、議論は続いています。公理的集合論の詳しい内容は 公理的集合論の主題です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連続体仮説は <InlineMath math="2^{\aleph_0} = \aleph_1" /> という命題である。</li>
                    <li>非可算な閉集合は、実数全体と同じ濃度をもつ。</li>
                    <li><InlineMath math="2^{\aleph_0}" /> は <InlineMath math="\aleph_\omega" /> になりえない。</li>
                    <li>ZFC が無矛盾なら、CH は ZFC から独立である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
