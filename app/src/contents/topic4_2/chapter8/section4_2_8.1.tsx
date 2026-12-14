import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LittlePicardTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">指数関数 <InlineMath math="e^z" /> は値 <InlineMath math="0" /> をとりません。では、2つの値をとらない整関数はあるでしょうか。ピカールの小定理は、定数以外にはないと答えます。本節では、正規族を球面の距離で扱う方法を整え、この定理を証明します。</p>

            <p className="leading-relaxed">球面の距離を使った収束の扱い方から始めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ピカールの定理は、値を少ししか除かないことは定数でない整関数には不可能だという、驚くほど強い主張です。証明には、関数の族の収束を、無限大も含めて扱う道具が必要になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">球面微分とマルティの定理</h2>
            <p className="leading-relaxed">有理型関数の列を扱うには、値を <InlineMath math="\hat{\mathbb{C}}" /> にとり、球面の距離で収束を測ります。球面上の長さの要素は <InlineMath math="2|dw|/(1+|w|^2)" /> です。</p>

            <ContentBox type="definition" title="Definition 8.1-1 (球面微分)">
                <p>有理型関数 <InlineMath math="f" /> に対し</p>
                <BlockMath math="f^{\#}(z) = \frac{|f'(z)|}{1 + |f(z)|^2}" />
                <p>を<b>球面微分（spherical derivative）</b>という。極では連続性により定める。有理型関数の族が、球面距離に関して広義一様収束する部分列を常にもつとき、正規であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (逆数との関係)">
                <p><InlineMath math="(1/f)^{\#} = f^{\#}" /> が成り立つ。<InlineMath math="f(z) = z" /> では <InlineMath math="f^{\#} = 1/(1+|z|^2)" /> である。<InlineMath math="f_n(z) = nz" /> では <InlineMath math="f_n^{\#}(0) = n" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">このような収束の極限がどんな関数になるかを、はじめに確認します。</p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (有理型関数の極限)">
                <p>領域 <InlineMath math="D" /> の有理型関数 <InlineMath math="f_n" /> が球面距離で <InlineMath math="f" /> に広義一様収束するとする。</p>
                <p>(1) <InlineMath math="f" /> は有理型関数か、恒等的に <InlineMath math="\infty" /> である。</p>
                <p>(2) すべての <InlineMath math="f_n" /> が値 <InlineMath math="c \in \hat{\mathbb{C}}" /> をとらず、<InlineMath math="f" /> が定数でなければ、<InlineMath math="f" /> も <InlineMath math="c" /> をとらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f(a) \ne \infty" /> ならば、<InlineMath math="a" /> の近くで大きな <InlineMath math="n" /> の <InlineMath math="f_n" /> は有界な正則関数となり、一様極限 <InlineMath math="f" /> は正則である。<InlineMath math="f(a) = \infty" /> ならば <InlineMath math="1/f_n" /> に同じ議論をして、<InlineMath math="1/f" /> が正則である。<InlineMath math="1/f" /> が恒等的に <InlineMath math="0" /> となる点の近傍全体は開かつ閉なので、<InlineMath math="f \equiv \infty" /> でなければ <InlineMath math="f" /> は有理型である。</p>
                <p>(2) <InlineMath math="c \ne \infty" /> で <InlineMath math="f(a) = c" /> とする。<InlineMath math="a" /> の近くで <InlineMath math="f_n - c" /> は零点のない正則関数で、<InlineMath math="f - c" /> に収束する。フルヴィッツの定理（Theorem 4.3-4）より <InlineMath math="f - c" /> は <InlineMath math="a" /> の近くで恒等的に <InlineMath math="0" /> となり、一致の定理より <InlineMath math="f" /> は定数で矛盾する。<InlineMath math="c = \infty" /> の場合は <InlineMath math="1/f_n" /> に同じ議論をする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">収束する部分列がいつ取れるかは、球面微分で判定できます。</p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (マルティの定理)">
                <p><InlineMath math="D" /> 上の有理型関数の族 <InlineMath math="\mathcal{F}" /> が正規であることと、<InlineMath math="\{f^{\#}\}" /> が局所一様有界であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f^{\#}" /> が円板上で <InlineMath math="M" /> 以下なら、2点を結ぶ線分の像の球面長は <InlineMath math="2M|z - w|" /> 以下である。よって <InlineMath math="\mathcal{F}" /> は球面距離で同程度連続で、<InlineMath math="\hat{\mathbb{C}}" /> はコンパクトだから Theorem 4.3-2 より正規である。</p>
                <p>逆に正規で、<InlineMath math="f_n^{\#}(z_n) \to \infty" />、<InlineMath math="z_n \to a \in D" /> となる列があるとする。部分列は <InlineMath math="g" /> に球面距離で収束する。<InlineMath math="g(a) \ne \infty" /> なら <InlineMath math="a" /> の近くで <InlineMath math="f_n \to g" /> が一様で導関数も収束するので <InlineMath math="f_n^{\#}" /> は有界である。<InlineMath math="g(a) = \infty" /> なら <InlineMath math="1/f_n" /> に同じ議論をし、<InlineMath math="(1/f_n)^{\#} = f_n^{\#}" /> を使う。いずれも矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">正規性の判定法がわかりました。次に、正規でないときに何が起こるかを、拡大して観察する方法を述べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ザルツマンの補題</h2>
            <p className="leading-relaxed">正規でない族は、うまく拡大すると定数でない整った極限をもちます。</p>

            <ContentBox type="theorem" title="Theorem 8.1-2 (ザルツマンの補題)">
                <p><InlineMath math="\mathbb{D}" /> 上の有理型関数の族が正規でなければ、族の列 <InlineMath math="f_n" />、点 <InlineMath math="z_n" />、正数 <InlineMath math="\rho_n \to 0" /> があって</p>
                <BlockMath math="g_n(\zeta) = f_n(z_n + \rho_n\zeta)" />
                <p>は <InlineMath math="\mathbb{C}" /> 上で、定数でない有理型関数 <InlineMath math="g" /> に球面距離で広義一様収束し、</p>
                <BlockMath math="g^{\#} \le g^{\#}(0) = 1" />
                <p>となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 8.1-1 より、<InlineMath math="r < 1" /> と <InlineMath math="f_n" />、<InlineMath math="|w_n| \le r" /> で <InlineMath math="f_n^{\#}(w_n) \to \infty" /> となるものがある。<InlineMath math="r < R < 1" /> をとり、<InlineMath math="|z| \le R" /> での</p>
                <BlockMath math="M_n = \max\left(1 - \frac{|z|^2}{R^2}\right)f_n^{\#}(z)" />
                <p>を実現する点を <InlineMath math="z_n" /> とする。<InlineMath math="M_n \to \infty" /> である。<InlineMath math="\rho_n = 1/f_n^{\#}(z_n)" /> とおくと <InlineMath math="\rho_n \le 1/M_n \to 0" /> である。<InlineMath math="M_n" /> の定義より</p>
                <BlockMath math="g_n^{\#}(\zeta) = \rho_nf_n^{\#}(z_n + \rho_n\zeta) \le \frac{R^2 - |z_n|^2}{R^2 - |z_n + \rho_n\zeta|^2}" />
                <p>である。<InlineMath math="\rho_n/(R - |z_n|) \to 0" /> なので、右辺は <InlineMath math="\zeta" /> の有界な範囲で一様に <InlineMath math="1" /> に近づく。よって Theorem 8.1-1 と Proposition 8.1-1 より部分列は有理型関数 <InlineMath math="g" /> に収束し、<InlineMath math="g^{\#} \le 1" />、<InlineMath math="\displaystyle g^{\#}(0) = \lim g_n^{\#}(0) = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="g^{\#}(0) = 1" /> なので、<InlineMath math="g" /> は定数ではありません。この拡大の手法が、ピカールの定理の鍵になります。</p>

            <ContentBox type="example" title="Example 8.1-2 (拡大の例)">
                <p><InlineMath math="f_n(z) = e^{nz}" /> は原点の近くで正規でない。<InlineMath math="z_n = 0" />、<InlineMath math="\rho_n = 2/n" /> とすると <InlineMath math="g_n(\zeta) = e^{2\zeta}" /> は <InlineMath math="n" /> によらず、<InlineMath math="g^{\#}(0) = 1" /> の整関数が得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">道具がそろったので、定理の証明に入ります。2つの値を除く関数から、除外値の非常に多い関数の族を作り、矛盾を導きます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">小定理の証明</h2>
            <p className="leading-relaxed">累乗根をとって、除外される値を増やすのがアイデアです。</p>

            <ContentBox type="theorem" title="Theorem 8.1-3 (ピカールの小定理)">
                <p>定数でない整関数がとらない複素数は、高々1つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2つの値をとらないとすると、1次変換で <InlineMath math="0" /> と <InlineMath math="1" /> をとらない定数でない整関数 <InlineMath math="f" /> としてよい。各 <InlineMath math="k" /> で <InlineMath math="f_k^{2^k} = f" /> となる整関数 <InlineMath math="f_k" /> がある（Corollary 2.1-2）。<InlineMath math="f_k" /> は <InlineMath math="0" /> と、<InlineMath math="1" /> の <InlineMath math="2^k" /> 乗根をすべてとらない。</p>
                <p>リウヴィルの定理と開写像定理より、<InlineMath math="|f(a)| = 1" />、<InlineMath math="f'(a) \ne 0" /> となる点 <InlineMath math="a" /> がある。このとき <InlineMath math="f_k^{\#}(a) = 2^{-k}|f'(a)|/2" /> である。<InlineMath math="h_k(z) = f_k(a + k2^kz)" /> とすると <InlineMath math="h_k^{\#}(0) = k|f'(a)|/2 \to \infty" /> なので、<InlineMath math="\{h_k\}" /> は <InlineMath math="\mathbb{D}" /> で正規でない。</p>
                <p>Theorem 8.1-2 より、<InlineMath math="h_k" /> を拡大した列の極限として定数でない <InlineMath math="g" /> を得る。<InlineMath math="h_k" /> は <InlineMath math="\infty" />、<InlineMath math="0" /> をとらず、<InlineMath math="k \ge m" /> なら <InlineMath math="1" /> の <InlineMath math="2^m" /> 乗根もとらないので、Proposition 8.1-1 より <InlineMath math="g" /> もこれらをとらない。したがって <InlineMath math="g" /> は整関数である。<InlineMath math="1" /> の <InlineMath math="2^m" /> 乗根全体は単位円周で稠密で、<InlineMath math="g(\mathbb{C})" /> は開集合だから、<InlineMath math="g" /> は円周上の値をとらない。連結性から <InlineMath math="|g| < 1" /> か <InlineMath math="|g| > 1" /> で、<InlineMath math="g" /> か <InlineMath math="1/g" /> が有界な整関数となる。リウヴィルの定理より定数で、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">除外値が1つある例は、指数関数です。</p>

            <ContentBox type="example" title="Example 8.1-3 (定理の使い方)">
                <p><InlineMath math="e^z" /> は <InlineMath math="0" /> だけをとらない。整関数 <InlineMath math="h" /> で、<InlineMath math="e^{h(z)} = 1" /> となる <InlineMath math="z" /> が存在しないものを考える。<InlineMath math="e^h" /> は <InlineMath math="0, 1" /> をとらないので定数であり、<InlineMath math="h" /> も定数である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="有理型関数の場合">
                <p>有理型関数は <InlineMath math="\infty" /> も値に含むので、とらない値は高々2つになります。<InlineMath math="\tan z" /> は <InlineMath math="\pm i" /> をとりません。球面から3点を除いた面が双曲型であることが、この「2」と「3」の境目の幾何学的な理由です。</p>
            </ContentBox>
            <p className="leading-relaxed">値を2つ除くという条件が、整関数を定数にしてしまうほど強いことがわかりました。次節では、同じ道具を特異点の近くに適用します。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有理型関数の族の正規性は、球面微分の局所一様有界性と同値である（Theorem 8.1-1）。</li>
                    <li>正規でない族は、拡大すると定数でない極限をもつ（Theorem 8.1-2）。</li>
                    <li>定数でない整関数の除外値は高々1つである（Theorem 8.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
