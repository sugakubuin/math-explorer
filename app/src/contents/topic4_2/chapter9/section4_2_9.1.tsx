import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MeromorphicFunctionsAndDivisors() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">コンパクトリーマン面の上には、定数でない正則関数がありません。そこで有理型関数を調べます。基本的な問いは「指定した場所に零点と極をもつ関数はあるか」です。本節では、零点と極の情報を記録する除数という道具を導入します。</p>

            <p className="leading-relaxed">言葉の準備が中心の節ですが、球面とトーラスの例で、問いの答えが面によって違うことを早くも確認します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">平面の有理関数は、零点と極を指定すれば定数倍を除いて決まりました。一般のリーマン面でも同じ問いを立てられますが、答えは面の形によって変わります。まず、問いを正確に述べる言葉を整えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">有理型関数体と位数</h2>
            <p className="leading-relaxed">以下、<InlineMath math="X" /> をコンパクトリーマン面とし、<InlineMath math="X" /> 上の有理型関数全体を <InlineMath math="\mathcal{M}(X)" /> と書きます。一致の定理より、恒等的に <InlineMath math="0" /> でない関数の零点は孤立するので、<InlineMath math="\mathcal{M}(X)" /> は体です。</p>

            <ContentBox type="definition" title="Definition 9.1-1 (位数)">
                <p><InlineMath math="f \in \mathcal{M}(X)" />（<InlineMath math="f \ne 0" />）と <InlineMath math="p \in X" /> に対し、<InlineMath math="p" /> の局所座標 <InlineMath math="z" />（<InlineMath math="z(p) = 0" />）でローラン展開</p>
                <BlockMath math="f = \sum_{n \ge m} c_nz^n \quad (c_m \ne 0)" />
                <p>するときの <InlineMath math="m" /> を、<InlineMath math="f" /> の <InlineMath math="p" /> における<b>位数（order）</b>といい <InlineMath math="\mathrm{ord}_p f" /> と書く。正なら零点、負なら極である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-1 (球面上の位数)">
                <p><InlineMath math="\hat{\mathbb{C}}" /> 上の <InlineMath math="f(z) = z^2/(z-1)^3" /> では <InlineMath math="\mathrm{ord}_0 f = 2" />、<InlineMath math="\mathrm{ord}_1 f = -3" /> である。<InlineMath math="\infty" /> では <InlineMath math="\zeta = 1/z" /> として <InlineMath math="f = \zeta/(1-\zeta)^3" /> なので <InlineMath math="\mathrm{ord}_\infty f = 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">位数は座標の取り方によりません。座標変換 <InlineMath math="z = h(w)" />、<InlineMath math="h'(0) \ne 0" /> は最初の項の次数を変えないからです。また <InlineMath math="\mathrm{ord}_p(fg) = \mathrm{ord}_pf + \mathrm{ord}_pg" /> と <InlineMath math="\mathrm{ord}_p(f+g) \ge \min(\mathrm{ord}_pf, \mathrm{ord}_pg)" /> が成り立ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">各点での位数という局所的な量が定まりました。関数の大域的な性質を調べるには、すべての点の位数をまとめて記録する必要があります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">除数</h2>

            <ContentBox type="definition" title="Definition 9.1-2 (除数と次数)">
                <p><InlineMath math="X" /> の点の整数係数の有限な形式和</p>
                <BlockMath math="D = \sum_{p \in X} n_p\,p" />
                <p>を<b>除数（divisor）</b>または因子という。除数全体のなすアーベル群を <InlineMath math="\mathrm{Div}(X)" /> と書く。整数 <InlineMath math="\displaystyle \deg D = \sum n_p" /> を <InlineMath math="D" /> の<b>次数（degree）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-2 (除数の計算)">
                <p><InlineMath math="D = 3p - q" />、<InlineMath math="E = q + 2r" /> ならば <InlineMath math="D + E = 3p + 2r" /> で、<InlineMath math="\deg D = 2" />、<InlineMath math="\deg(D+E) = 5" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">有理型関数は、零点と極を記録した除数を定めます。</p>

            <ContentBox type="definition" title="Definition 9.1-3 (主除数と線形同値)">
                <p><InlineMath math="f \in \mathcal{M}(X)" />、<InlineMath math="f \ne 0" /> に対し</p>
                <BlockMath math="(f) = \sum_{p \in X}(\mathrm{ord}_pf)\,p" />
                <p>を<b>主除数（principal divisor）</b>という。<InlineMath math="D - E" /> が主除数のとき、<InlineMath math="D" /> と <InlineMath math="E" /> は<b>線形同値（linearly equivalent）</b>であるといい、<InlineMath math="D \sim E" /> と書く。商群 <InlineMath math="\mathrm{Div}(X)/\{(f)\}" /> を<b>ピカール群</b> <InlineMath math="\mathrm{Pic}(X)" />、または除数類群という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-3 (球面の主除数)">
                <p>Example 9.1-1 の <InlineMath math="f" /> では <InlineMath math="(f) = 2\cdot[0] - 3\cdot[1] + [\infty]" /> である。次数は <InlineMath math="0" /> になっている。</p>
            </ContentBox>
            <p className="leading-relaxed">次数が <InlineMath math="0" /> になるのは偶然ではありません。</p>

            <ContentBox type="theorem" title="Theorem 9.1-1 (主除数の次数)">
                <p>すべての <InlineMath math="f \in \mathcal{M}(X)" />（<InlineMath math="f \ne 0" />）に対して次が成り立つ。</p>
                <BlockMath math="\deg(f) = 0" />
                <p>また</p>
                <BlockMath math="(fg) = (f) + (g)" />
                <p>で、<InlineMath math="(f) = 0" /> は <InlineMath math="f" /> が定数であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定数でない <InlineMath math="f" /> では、Corollary 3.5-1 より零点と極の個数が重複度を込めて等しいので次数は <InlineMath math="0" /> である。定数では <InlineMath math="(f) = 0" /> である。積の公式は位数の加法性である。<InlineMath math="(f) = 0" /> なら極がないので <InlineMath math="f" /> は正則で、Theorem 3.3-1 より定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって次数は <InlineMath math="\mathrm{Pic}(X)" /> 上で定まります。次の問いは、次数 <InlineMath math="0" /> の除数はいつ主除数になるかです。球面では常にそうなります。</p>

            <ContentBox type="theorem" title="Theorem 9.1-2 (球面の除数)">
                <p><InlineMath math="\hat{\mathbb{C}}" /> 上の除数 <InlineMath math="D" /> が主除数であることと <InlineMath math="\deg D = 0" /> は同値である。したがって次の同型がある。</p>
                <BlockMath math="\mathrm{Pic}(\hat{\mathbb{C}}) \cong \mathbb{Z}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は Theorem 9.1-1 である。<InlineMath math="\deg D = 0" /> とし、有限の点 <InlineMath math="a_j" /> の係数を <InlineMath math="n_j" /> とする。<InlineMath math="\displaystyle f(z) = \prod(z - a_j)^{n_j}" /> は <InlineMath math="\infty" /> で位数 <InlineMath math="\displaystyle -\sum n_j" /> をもつ。これは <InlineMath math="\deg D = 0" /> より <InlineMath math="D" /> の <InlineMath math="\infty" /> の係数に等しいので <InlineMath math="(f) = D" /> である。同型は次数写像が与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">トーラスでは事情が異なります。</p>

            <ContentBox type="example" title="Example 9.1-4 (トーラスの反例)">
                <p><InlineMath math="X = \mathbb{C}/\Lambda" /> と相異なる点 <InlineMath math="p, q" /> に対し、<InlineMath math="p - q" /> は次数 <InlineMath math="0" /> だが主除数でない。<InlineMath math="(f) = p - q" /> なら <InlineMath math="f" /> は1位の極を1つだけもち、次数 <InlineMath math="1" /> の写像 <InlineMath math="X \to \hat{\mathbb{C}}" /> となる。これは <InlineMath math="X" /> が球面と双正則であることを意味し、種数に反する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="数論との対応">
                <p>除数の考えは、整数環のイデアルの素因数分解とそっくりです。点が素イデアルに、主除数が単項イデアルに、ピカール群がイデアル類群に対応します。有限体上の代数曲線では、この類似が定理の移植を可能にし、リーマン予想の類似がヴェイユによって証明されました。</p>
            </ContentBox>
            <p className="leading-relaxed">零点と極の情報を除数にまとめると、関数の存在の問題を代数的に扱えます。次節では、条件を不等式に緩めて、関数の空間の大きさを調べます。</p>

            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>除数は点の整数係数の形式和で、有理型関数は主除数を定める（Definition 9.1-2、Definition 9.1-3）。</li>
                    <li>主除数の次数は <InlineMath math="0" /> である（Theorem 9.1-1）。</li>
                    <li>球面では次数 <InlineMath math="0" /> の除数はすべて主除数だが、トーラスではそうでない（Theorem 9.1-2、Example 9.1-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
