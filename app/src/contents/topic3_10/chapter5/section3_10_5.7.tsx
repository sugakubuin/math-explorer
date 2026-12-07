import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalBasisTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ガロア拡大 <InlineMath math="L/K" /> は、<InlineMath math="K" /> 上のベクトル空間であると同時に、ガロア群が作用する空間でもあります。本節では、1つの元の共役だけで基底が作れることを示します。この正規基底定理により、作用の様子が完全にわかります。以下の記号は前節と同じです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規基底</h2>
            <p className="leading-relaxed">べき <InlineMath math="1, \alpha, \ldots, \alpha^{n-1}" /> の基底は計算に便利ですが、ガロア群の作用は複雑になります。作用を単純にする基底を考えます。</p>

            <ContentBox type="definition" title="Definition 5.7-1 (正規基底)">
                <p><InlineMath math="\alpha \in L" /> の共役 <InlineMath math="\{ \sigma(\alpha) \mid \sigma \in G \}" /> が <InlineMath math="K" /> 上の <InlineMath math="L" /> の基底になるとき、これを<b>正規基底（normal basis）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.7-1 (2次拡大と円分体)">
                <p><InlineMath math="\mathbb{Q}(\sqrt{2})" /> では <InlineMath math="\alpha = 1 + \sqrt{2}" /> の共役 <InlineMath math="1 \pm \sqrt{2}" /> が正規基底である。<InlineMath math="\alpha = \sqrt{2}" /> の共役 <InlineMath math="\pm \sqrt{2}" /> は1次従属で、正規基底でない。素数 <InlineMath math="p" /> について、<InlineMath math="\mathbb{Q}(\zeta_p)" /> の元 <InlineMath math="\zeta_p" /> の共役 <InlineMath math="\zeta_p, \ldots, \zeta_p^{p-1}" /> は正規基底である。</p>
            </ContentBox>
            <p className="leading-relaxed">どんな <InlineMath math="\alpha" /> でもよいわけではありません。判定には行列式が使えます。</p>

            <ContentBox type="lemma" title="Lemma 5.7-1 (行列式による判定)">
                <p><InlineMath math="G = \{ \sigma_1, \ldots, \sigma_n \}" /> とする。<InlineMath math="\det ( \sigma_i^{-1} \sigma_j (\alpha) ) \neq 0" /> ならば、<InlineMath math="\alpha" /> の共役は正規基底である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c_j \in K" /> で <InlineMath math="\displaystyle \sum_j c_j \sigma_j(\alpha) = 0" /> とする。<InlineMath math="\sigma_i^{-1}" /> を施すと、すべての <InlineMath math="i" /> で <InlineMath math="\displaystyle \sum_j c_j \sigma_i^{-1} \sigma_j (\alpha) = 0" /> となる。係数行列の行列式が <InlineMath math="0" /> でないので、<InlineMath math="c = 0" /> である。<InlineMath math="n = [L : K]" /> 個の一次独立な元は基底である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">行列式が <InlineMath math="0" /> でない <InlineMath math="\alpha" /> が存在することを示せば、定理が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規基底定理</h2>
            <p className="leading-relaxed">基礎体が無限の場合と、拡大が巡回の場合で、別の議論をします。有限体の拡大は巡回なので、この2つですべての場合を尽くします。</p>

            <ContentBox type="theorem" title="Theorem 5.7-1 (正規基底定理)">
                <p>有限次ガロア拡大は、正規基底をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>巡回拡大の場合。<InlineMath math="\sigma" /> を生成元とし、<InlineMath math="L" /> を <InlineMath math="t" /> の作用を <InlineMath math="\sigma" /> とする <InlineMath math="K[t]" /> 加群とみる。指標の一次独立性より、<InlineMath math="1, \sigma, \ldots, \sigma^{n-1}" /> は <InlineMath math="K" /> 上一次独立である。よって <InlineMath math="\sigma" /> の最小多項式は <InlineMath math="t^n - 1" /> で、次数は <InlineMath math="\dim_K L = n" /> に等しい。単項イデアル整域上の加群の構造定理より、最小多項式の次数が次元に等しい線形変換は巡回ベクトル <InlineMath math="\alpha" /> をもつ。このとき <InlineMath math="\alpha, \sigma \alpha, \ldots, \sigma^{n-1} \alpha" /> が基底になる。</p>
                <p><InlineMath math="K" /> が無限体の場合。<InlineMath math="\sigma_1 = \mathrm{id}" /> とし、<InlineMath math="L" /> の <InlineMath math="K" /> 上の基底 <InlineMath math="w_1, \ldots, w_n" /> をとる。変数 <InlineMath math="x = (x_1, \ldots, x_n)" /> の次の多項式を考える。</p>
                <BlockMath math="P(x) = \det \Bigl( \sum_{k} x_k\, \sigma_i^{-1} \sigma_j (w_k) \Bigr)" />
                <p>行列 <InlineMath math="(\sigma_j (w_k))" /> は <InlineMath math="L" /> 上で正則である。一次従属な関係があれば Lemma 5.6-1 に反するからである。そこで <InlineMath math="x \in L^n" /> を、<InlineMath math="\displaystyle \sum_k x_k \sigma_j(w_k)" /> が <InlineMath math="j = 1" /> で <InlineMath math="1" />、他で <InlineMath math="0" /> となるように選べる。このとき行列は単位行列になるので <InlineMath math="P(x) = 1" /> である。よって <InlineMath math="P" /> は <InlineMath math="0" /> でない多項式である。</p>
                <p><InlineMath math="K" /> は無限体なので、<InlineMath math="P(a) \neq 0" /> となる <InlineMath math="a \in K^n" /> がある。<InlineMath math="\displaystyle \alpha = \sum a_k w_k" /> とおくと、行列式は <InlineMath math="P(a) \neq 0" /> なので、Lemma 5.7-1 より正規基底が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理を作用の言葉で言い換えます。</p>

            <ContentBox type="corollary" title="Corollary 5.7-1 (ガロア群の正則表現)">
                <p><InlineMath math="L" /> は、<InlineMath math="K[G]" /> 加群として群環 <InlineMath math="K[G]" /> と同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正規基底 <InlineMath math="\{ \sigma \alpha \}" /> をとり、<InlineMath math="\displaystyle \sum c_{\sigma} \sigma \in K[G]" /> を <InlineMath math="\displaystyle \sum c_{\sigma} \sigma(\alpha)" /> に対応させる。基底を基底に移すので <InlineMath math="K" /> 線形同型であり、<InlineMath math="\tau \in G" /> の左からの積と <InlineMath math="\tau" /> の作用は両立する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">つまり、ガロア群の <InlineMath math="L" /> への作用は、群が自分自身を並べ替える正則表現と同じものです。</p>

            <ContentBox type="example" title="Example 5.7-2 (有限体の正規基底)">
                <p><InlineMath math="\mathbb{F}_4 = \mathbb{F}_2(\omega)" />（<InlineMath math="\omega^2 + \omega + 1 = 0" />）では、フロベニウス写像は <InlineMath math="\omega" /> を <InlineMath math="\omega^2 = \omega + 1" /> に移す。<InlineMath math="\{ \omega, \omega^2 \}" /> は一次独立なので正規基底である。この基底では、2乗の計算は座標の入れ替えになる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="計算への応用">
                <p>有限体の正規基底を使うと、<InlineMath math="p" /> 乗の計算が座標の巡回シフトだけで済みます。このため、暗号や符号の回路で利用されます。代数体の整数環に正規基底があるかという問題は、はるかに難しく、ガロア加群の理論として研究されています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.7 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規基底は、1つの元の共役全体からなる基底である。</li>
                    <li>有限次ガロア拡大は、必ず正規基底をもつ。</li>
                    <li>したがって <InlineMath math="L" /> は、<InlineMath math="K[G]" /> 加群として群環と同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
